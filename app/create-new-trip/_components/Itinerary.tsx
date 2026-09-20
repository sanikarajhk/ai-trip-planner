"use client";

import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  MapPin,
  Sparkles,
  ExternalLink,
  Share2,
  Plus,
  Pencil,
  Trash2,
  ChevronUp,
  ChevronDown,
  User,
  X,
  Loader2,
  AlertTriangle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useMutation } from 'convex/react';
import { api } from '@/convex/_generated/api';
import { Id } from '@/convex/_generated/dataModel';

export interface ActivityItem {
  id?: string;
  time?: string;
  activity?: string;
  name?: string;
  title?: string;
  description?: string;
  location?: string;
  addedBy?: string;
  addedById?: string;
}

export interface DayPlan {
  day?: number | string;
  theme?: string;
  activities?: ActivityItem[];
  morning?: ActivityItem | string;
  afternoon?: ActivityItem | string;
  evening?: ActivityItem | string;
}

export interface ItineraryProps {
  itinerary?: {
    tripTitle?: string;
    overview?: string;
    days?: DayPlan[];
  };
  onShare?: () => void;
  tripId?: string;
  canEdit?: boolean;
  currentUserId?: string;
  currentUserName?: string;
}

function Itinerary({
  itinerary,
  onShare,
  tripId,
  canEdit = false,
  currentUserId,
  currentUserName,
}: ItineraryProps) {
  // Convex mutations for collaborative editing
  const addItineraryActivityMutation = useMutation(api.trips.addItineraryActivity);
  const editItineraryActivityMutation = useMutation(api.trips.editItineraryActivity);
  const deleteItineraryActivityMutation = useMutation(api.trips.deleteItineraryActivity);
  const moveItineraryActivityMutation = useMutation(api.trips.moveItineraryActivity);

  // Modals state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [addDayIndex, setAddDayIndex] = useState<number>(0);
  const [editingItem, setEditingItem] = useState<{
    dayIndex: number;
    activityIndex: number;
    activity: ActivityItem;
  } | null>(null);

  const [deletingItem, setDeletingItem] = useState<{
    dayIndex: number;
    activityIndex: number;
    activityTitle: string;
  } | null>(null);

  // Form inputs
  const [formActivity, setFormActivity] = useState('');
  const [formTime, setFormTime] = useState('');
  const [formLocation, setFormLocation] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formTargetDayIndex, setFormTargetDayIndex] = useState<number>(0);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  if (!itinerary || !itinerary.days || itinerary.days.length === 0) {
    return (
      <div className='w-full h-[85vh] rounded-2xl border border-dashed border-border flex flex-col items-center justify-center p-8 text-center bg-card'>
        <div className='w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-3'>
          <Calendar className='w-7 h-7 text-primary' />
        </div>
        <h3 className='text-lg font-semibold mb-1'>No Itinerary Yet</h3>
        <p className='text-muted-foreground text-sm max-w-sm'>
          Chat with the AI assistant on the left to answer a few quick travel questions, and your personalized itinerary will appear here.
        </p>
      </div>
    );
  }

  const isEditable = Boolean(canEdit && tripId && currentUserId);

  // Open Add Modal
  const openAddModal = (dayIdx: number) => {
    setAddDayIndex(dayIdx);
    setFormActivity('');
    setFormTime('');
    setFormLocation('');
    setFormDescription('');
    setActionError(null);
    setIsAddModalOpen(true);
  };

  // Open Edit Modal
  const openEditModal = (dayIndex: number, activityIndex: number, act: ActivityItem) => {
    setEditingItem({ dayIndex, activityIndex, activity: act });
    setFormActivity(act.activity || act.name || act.title || '');
    setFormTime(act.time || '');
    setFormLocation(act.location || '');
    setFormDescription(act.description || '');
    setFormTargetDayIndex(dayIndex);
    setActionError(null);
  };

  // Open Delete Confirmation Modal
  const openDeleteModal = (dayIndex: number, activityIndex: number, activityTitle: string) => {
    setActionError(null);
    setDeletingItem({ dayIndex, activityIndex, activityTitle });
  };

  // Handle Add Submit
  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tripId || !currentUserId || !formActivity.trim()) return;

    setIsSubmitting(true);
    setActionError(null);
    try {
      await addItineraryActivityMutation({
        tripId: tripId as Id<'TripsTable'>,
        userId: currentUserId,
        userName: currentUserName || 'Traveler',
        dayIndex: addDayIndex,
        activity: {
          activity: formActivity.trim(),
          time: formTime.trim() || undefined,
          location: formLocation.trim() || undefined,
          description: formDescription.trim() || undefined,
        },
      });
      setIsAddModalOpen(false);
      setFormActivity('');
      setFormTime('');
      setFormLocation('');
      setFormDescription('');
    } catch (err: any) {
      console.error('Failed to add activity:', err);
      setActionError(err?.message || 'Failed to add activity. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle Edit Submit
  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem || !tripId || !currentUserId || !formActivity.trim()) return;

    setIsSubmitting(true);
    setActionError(null);
    try {
      await editItineraryActivityMutation({
        tripId: tripId as Id<'TripsTable'>,
        userId: currentUserId,
        userName: currentUserName || 'Traveler',
        dayIndex: editingItem.dayIndex,
        activityIndex: editingItem.activityIndex,
        activity: {
          activity: formActivity.trim(),
          time: formTime.trim() || undefined,
          location: formLocation.trim() || undefined,
          description: formDescription.trim() || undefined,
        },
      });

      // If user selected a different day, move it
      if (formTargetDayIndex !== editingItem.dayIndex) {
        await moveItineraryActivityMutation({
          tripId: tripId as Id<'TripsTable'>,
          userId: currentUserId,
          fromDayIndex: editingItem.dayIndex,
          fromActivityIndex: editingItem.activityIndex,
          toDayIndex: formTargetDayIndex,
          toActivityIndex: 9999,
        });
      }

      setEditingItem(null);
      setFormActivity('');
      setFormTime('');
      setFormLocation('');
      setFormDescription('');
    } catch (err: any) {
      console.error('Failed to edit activity:', err);
      setActionError(err?.message || 'Failed to edit activity. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle Delete Confirm
  const handleDeleteConfirm = async () => {
    if (!deletingItem || !tripId || !currentUserId) return;

    setIsSubmitting(true);
    setActionError(null);
    try {
      await deleteItineraryActivityMutation({
        tripId: tripId as Id<'TripsTable'>,
        userId: currentUserId,
        dayIndex: deletingItem.dayIndex,
        activityIndex: deletingItem.activityIndex,
      });
      setDeletingItem(null);
    } catch (err: any) {
      console.error('Failed to delete activity:', err);
      setActionError(err?.message || 'Failed to delete activity. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle Move Up / Down
  const handleMoveActivity = async (
    dayIndex: number,
    activityIndex: number,
    direction: 'up' | 'down'
  ) => {
    if (!tripId || !currentUserId || isSubmitting) return;
    const targetIndex = direction === 'up' ? activityIndex - 1 : activityIndex + 1;
    if (targetIndex < 0) return;

    setIsSubmitting(true);
    try {
      await moveItineraryActivityMutation({
        tripId: tripId as Id<'TripsTable'>,
        userId: currentUserId,
        fromDayIndex: dayIndex,
        fromActivityIndex: activityIndex,
        toDayIndex: dayIndex,
        toActivityIndex: targetIndex,
      });
    } catch (err: any) {
      console.error('Failed to reorder activity:', err);
      alert(err?.message || 'Failed to reorder activity.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className='w-full h-[85vh] overflow-y-auto rounded-2xl border border-border bg-card p-6 shadow-sm space-y-6'>
      {itinerary.tripTitle && (
        <div className='border-b pb-4 flex items-center justify-between flex-wrap gap-3'>
          <div>
            <div className='flex items-center gap-2 text-primary font-medium text-sm mb-1'>
              <Sparkles className='w-4 h-4' /> AI Generated Trip Plan
            </div>
            <h2 className='text-2xl font-bold'>{itinerary.tripTitle}</h2>
            {itinerary.overview && (
              <p className='text-muted-foreground text-sm mt-1'>{itinerary.overview}</p>
            )}
          </div>
          {onShare && (
            <Button
              onClick={onShare}
              size='sm'
              className='flex items-center gap-2 shadow-xs shrink-0'
            >
              <Share2 className='w-4 h-4' /> Share Trip
            </Button>
          )}
        </div>
      )}

      <div className='space-y-6'>
        {itinerary.days.map((dayPlan, idx) => {
          const rawDay = dayPlan.day;
          let dayLabel = `Day ${idx + 1}`;
          if (typeof rawDay === 'number') {
            dayLabel = `Day ${rawDay}`;
          } else if (typeof rawDay === 'string') {
            dayLabel = rawDay.toLowerCase().startsWith('day') ? rawDay : `Day ${rawDay}`;
          }

          // Normalize activities from dayPlan
          let activities: ActivityItem[] = [];
          if (Array.isArray(dayPlan.activities) && dayPlan.activities.length > 0) {
            activities = dayPlan.activities.map((a: any) => ({
              id: a?.id,
              time: a?.time || '',
              activity: a?.activity || a?.name || a?.title || (typeof a === 'string' ? a : 'Activity'),
              description: a?.description || a?.details || '',
              location: a?.location || a?.place || '',
              addedBy: a?.addedBy,
              addedById: a?.addedById,
            }));
          } else {
            const periods = ['Morning', 'Afternoon', 'Evening'] as const;
            for (const period of periods) {
              const key = period.toLowerCase() as 'morning' | 'afternoon' | 'evening';
              const val = (dayPlan as any)?.[key];
              if (val) {
                if (typeof val === 'string') {
                  activities.push({ time: period, activity: val });
                } else if (typeof val === 'object') {
                  activities.push({
                    id: val.id,
                    time: val.time || period,
                    activity: val.activity || val.name || val.title || period,
                    description: val.description || '',
                    location: val.location || '',
                    addedBy: val.addedBy,
                    addedById: val.addedById,
                  });
                }
              }
            }
          }

          return (
            <div key={idx} className='border rounded-xl p-5 bg-muted/20 space-y-3'>
              <div className='flex items-center justify-between flex-wrap gap-2'>
                <h3 className='font-bold text-lg text-primary'>
                  {dayLabel}{dayPlan.theme ? `: ${dayPlan.theme}` : ''}
                </h3>

                {isEditable && (
                  <Button
                    type='button'
                    variant='outline'
                    size='sm'
                    onClick={() => openAddModal(idx)}
                    className='flex items-center gap-1.5 h-8 text-xs font-semibold hover:border-primary hover:text-primary transition-colors'
                  >
                    <Plus className='w-3.5 h-3.5' /> Add Activity
                  </Button>
                )}
              </div>

              {activities.length > 0 ? (
                <div className='space-y-3 pt-2'>
                  {activities.map((act, aIdx) => (
                    <div
                      key={act.id || aIdx}
                      className='flex gap-3 items-start bg-background p-3.5 rounded-lg border group hover:border-border/80 transition-colors'
                    >
                      {act.time && (
                        <span className='flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded bg-primary/10 text-primary shrink-0'>
                          <Clock className='w-3 h-3' />
                          {act.time}
                        </span>
                      )}

                      <div className='flex-1 space-y-1 min-w-0'>
                        <div className='flex items-center gap-2 flex-wrap'>
                          <span className='font-medium text-sm text-foreground break-words'>
                            {act.activity}
                          </span>

                          {act.addedBy && (
                            <span className='inline-flex items-center gap-1 text-[11px] font-medium text-muted-foreground bg-muted/80 px-2 py-0.5 rounded-full'>
                              <User className='w-3 h-3 text-primary' />
                              <span>Added by {act.addedBy}</span>
                            </span>
                          )}
                        </div>

                        {act.description && (
                          <p className='text-xs text-muted-foreground break-words leading-relaxed'>
                            {act.description}
                          </p>
                        )}

                        {act.location && (
                          <div className='flex items-center gap-1 text-xs text-muted-foreground pt-1'>
                            <MapPin className='w-3 h-3 text-rose-500 shrink-0' />
                            <a
                              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(act.location)}`}
                              target='_blank'
                              rel='noopener noreferrer'
                              className='hover:underline hover:text-foreground inline-flex items-center gap-1 truncate'
                            >
                              <span className='truncate'>{act.location}</span>
                              <ExternalLink className='w-2.5 h-2.5 opacity-60 shrink-0' />
                            </a>
                          </div>
                        )}
                      </div>

                      {/* Collaborative Action Controls */}
                      {isEditable && (
                        <div className='flex items-center gap-0.5 shrink-0 pt-0.5'>
                          <button
                            type='button'
                            disabled={aIdx === 0 || isSubmitting}
                            onClick={() => handleMoveActivity(idx, aIdx, 'up')}
                            className='p-1 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground disabled:opacity-25 disabled:cursor-not-allowed transition-colors'
                            title='Move Up'
                          >
                            <ChevronUp className='w-4 h-4' />
                          </button>
                          <button
                            type='button'
                            disabled={aIdx === activities.length - 1 || isSubmitting}
                            onClick={() => handleMoveActivity(idx, aIdx, 'down')}
                            className='p-1 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground disabled:opacity-25 disabled:cursor-not-allowed transition-colors'
                            title='Move Down'
                          >
                            <ChevronDown className='w-4 h-4' />
                          </button>
                          <button
                            type='button'
                            disabled={isSubmitting}
                            onClick={() => openEditModal(idx, aIdx, act)}
                            className='p-1 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors ml-0.5'
                            title='Edit Activity'
                          >
                            <Pencil className='w-3.5 h-3.5' />
                          </button>
                          <button
                            type='button'
                            disabled={isSubmitting}
                            onClick={() => openDeleteModal(idx, aIdx, act.activity || 'Activity')}
                            className='p-1 rounded-md hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors'
                            title='Remove Activity'
                          >
                            <Trash2 className='w-3.5 h-3.5' />
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className='text-center py-4 text-xs text-muted-foreground italic border border-dashed rounded-lg'>
                  No activities scheduled for this day yet.
                </div>
              )}

              {/* Bottom Add Activity button for quick access */}
              {isEditable && activities.length > 0 && (
                <div className='pt-1'>
                  <Button
                    type='button'
                    variant='outline'
                    size='sm'
                    onClick={() => openAddModal(idx)}
                    className='w-full sm:w-auto flex items-center justify-center gap-1.5 text-xs font-medium hover:border-primary hover:text-primary transition-colors border-dashed'
                  >
                    <Plus className='w-3.5 h-3.5' /> Add Activity
                  </Button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Add / Edit Activity Modal */}
      {(isAddModalOpen || editingItem) && (
        <div className='fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4'>
          <div className='bg-card border rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4 animate-in fade-in zoom-in-95 max-h-[90vh] overflow-y-auto'>
            <div className='flex items-center justify-between border-b pb-3'>
              <div className='flex items-center gap-2.5'>
                <div className='w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center text-primary'>
                  {editingItem ? <Pencil className='w-4 h-4' /> : <Plus className='w-4 h-4' />}
                </div>
                <div>
                  <h3 className='font-bold text-lg leading-tight'>
                    {editingItem ? 'Edit Activity' : `Add Activity — Day ${addDayIndex + 1}`}
                  </h3>
                  <p className='text-xs text-muted-foreground'>
                    {editingItem
                      ? 'Update activity details for the shared itinerary'
                      : 'Add a new spot or activity to the shared itinerary'}
                  </p>
                </div>
              </div>
              <button
                type='button'
                disabled={isSubmitting}
                onClick={() => {
                  setIsAddModalOpen(false);
                  setEditingItem(null);
                  setActionError(null);
                }}
                className='p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors'
              >
                <X className='w-5 h-5' />
              </button>
            </div>

            <form
              onSubmit={editingItem ? handleEditSubmit : handleAddSubmit}
              className='space-y-4 pt-1'
            >
              {/* Day selection when editing */}
              {editingItem && (itinerary.days?.length || 0) > 1 && (
                <div className='space-y-1.5'>
                  <label className='text-xs font-semibold text-foreground'>Target Day</label>
                  <select
                    value={formTargetDayIndex}
                    onChange={(e) => setFormTargetDayIndex(Number(e.target.value))}
                    className='w-full text-sm border rounded-lg p-2.5 bg-background text-foreground focus:outline-hidden focus:ring-2 focus:ring-primary'
                  >
                    {itinerary.days?.map((d, dIdx) => (
                      <option key={dIdx} value={dIdx}>
                        Day {dIdx + 1}{d.theme ? `: ${d.theme}` : ''}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Activity Name */}
              <div className='space-y-1.5'>
                <label className='text-xs font-semibold text-foreground'>
                  Activity / Place Name <span className='text-destructive'>*</span>
                </label>
                <Input
                  value={formActivity}
                  onChange={(e) => setFormActivity(e.target.value)}
                  placeholder='e.g. Louvre Museum & Mona Lisa'
                  required
                  disabled={isSubmitting}
                  autoFocus
                />
              </div>

              {/* Time / Slot */}
              <div className='space-y-1.5'>
                <label className='text-xs font-semibold text-foreground'>
                  Time / Slot <span className='text-xs text-muted-foreground'>(Optional)</span>
                </label>
                <Input
                  value={formTime}
                  onChange={(e) => setFormTime(e.target.value)}
                  placeholder='e.g. Morning, 10:00 AM, Evening'
                  disabled={isSubmitting}
                />
              </div>

              {/* Location */}
              <div className='space-y-1.5'>
                <label className='text-xs font-semibold text-foreground'>
                  Location <span className='text-xs text-muted-foreground'>(Optional)</span>
                </label>
                <Input
                  value={formLocation}
                  onChange={(e) => setFormLocation(e.target.value)}
                  placeholder='e.g. Rue de Rivoli, 75001 Paris, France'
                  disabled={isSubmitting}
                />
              </div>

              {/* Description */}
              <div className='space-y-1.5'>
                <label className='text-xs font-semibold text-foreground'>
                  Notes / Details <span className='text-xs text-muted-foreground'>(Optional)</span>
                </label>
                <Textarea
                  rows={3}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  placeholder='e.g. Pre-booked tickets online. Meet at pyramid entrance.'
                  disabled={isSubmitting}
                  className='resize-none'
                />
              </div>

              {actionError && (
                <div className='p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-xs leading-relaxed'>
                  {actionError}
                </div>
              )}

              <div className='flex items-center justify-end gap-2 pt-3 border-t'>
                <Button
                  type='button'
                  variant='outline'
                  size='sm'
                  disabled={isSubmitting}
                  onClick={() => {
                    setIsAddModalOpen(false);
                    setEditingItem(null);
                    setActionError(null);
                  }}
                >
                  Cancel
                </Button>
                <Button
                  type='submit'
                  size='sm'
                  disabled={isSubmitting || !formActivity.trim()}
                  className='flex items-center gap-1.5'
                >
                  {isSubmitting && <Loader2 className='w-3.5 h-3.5 animate-spin' />}
                  <span>{editingItem ? 'Save Changes' : 'Add Activity'}</span>
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deletingItem && (
        <div className='fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4'>
          <div className='bg-card border rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4 animate-in fade-in zoom-in-95'>
            <div className='flex items-center gap-3'>
              <div className='w-10 h-10 rounded-full bg-destructive/10 flex items-center justify-center text-destructive shrink-0'>
                <AlertTriangle className='w-5 h-5' />
              </div>
              <div>
                <h3 className='font-bold text-lg leading-tight'>Remove Activity</h3>
                <p className='text-xs text-muted-foreground'>This action cannot be undone.</p>
              </div>
            </div>

            <p className='text-sm text-foreground/80 leading-relaxed'>
              Are you sure you want to remove{' '}
              <span className='font-semibold text-foreground'>
                &ldquo;{deletingItem.activityTitle}&rdquo;
              </span>{' '}
              from Day {deletingItem.dayIndex + 1}? This will update the shared itinerary for all trip members.
            </p>

            {actionError && (
              <div className='p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-xs leading-relaxed'>
                {actionError}
              </div>
            )}

            <div className='flex items-center justify-end gap-2 pt-2 border-t'>
              <Button
                type='button'
                variant='outline'
                size='sm'
                disabled={isSubmitting}
                onClick={() => {
                  setDeletingItem(null);
                  setActionError(null);
                }}
              >
                Cancel
              </Button>
              <Button
                type='button'
                variant='destructive'
                size='sm'
                disabled={isSubmitting}
                onClick={handleDeleteConfirm}
                className='flex items-center gap-1.5'
              >
                {isSubmitting && <Loader2 className='w-3.5 h-3.5 animate-spin' />}
                <span>Remove Activity</span>
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Itinerary;