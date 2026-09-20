import React from 'react';
import { Calendar, Clock, MapPin, Sparkles, ExternalLink } from 'lucide-react';

export interface ActivityItem {
  time?: string;
  activity?: string;
  name?: string;
  title?: string;
  description?: string;
  location?: string;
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
}

function Itinerary({ itinerary }: ItineraryProps) {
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

  return (
    <div className='w-full h-[85vh] overflow-y-auto rounded-2xl border border-border bg-card p-6 shadow-sm space-y-6'>
      {itinerary.tripTitle && (
        <div className='border-b pb-4'>
          <div className='flex items-center gap-2 text-primary font-medium text-sm mb-1'>
            <Sparkles className='w-4 h-4' /> AI Generated Trip Plan
          </div>
          <h2 className='text-2xl font-bold'>{itinerary.tripTitle}</h2>
          {itinerary.overview && (
            <p className='text-muted-foreground text-sm mt-1'>{itinerary.overview}</p>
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
          let activities: Array<{ time?: string; activity: string; description?: string; location?: string }> = [];
          if (Array.isArray(dayPlan.activities) && dayPlan.activities.length > 0) {
            activities = dayPlan.activities.map((a: any) => ({
              time: a?.time || '',
              activity: a?.activity || a?.name || a?.title || (typeof a === 'string' ? a : 'Activity'),
              description: a?.description || a?.details || '',
              location: a?.location || a?.place || '',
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
                    time: val.time || period,
                    activity: val.activity || val.name || val.title || period,
                    description: val.description || '',
                    location: val.location || '',
                  });
                }
              }
            }
          }

          return (
            <div key={idx} className='border rounded-xl p-5 bg-muted/20 space-y-3'>
              <div className='flex items-center justify-between'>
                <h3 className='font-bold text-lg text-primary'>
                  {dayLabel}{dayPlan.theme ? `: ${dayPlan.theme}` : ''}
                </h3>
              </div>

              {activities.length > 0 ? (
                <div className='space-y-3 pt-2'>
                  {activities.map((act, aIdx) => (
                    <div key={aIdx} className='flex gap-3 items-start bg-background p-3.5 rounded-lg border'>
                      {act.time && (
                        <span className='flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded bg-primary/10 text-primary shrink-0'>
                          <Clock className='w-3 h-3' />
                          {act.time}
                        </span>
                      )}
                      <div className='flex-1 space-y-1'>
                        <div className='font-medium text-sm'>{act.activity}</div>
                        {act.description && (
                          <p className='text-xs text-muted-foreground'>{act.description}</p>
                        )}
                        {act.location && (
                          <div className='flex items-center gap-1 text-xs text-muted-foreground pt-1'>
                            <MapPin className='w-3 h-3 text-rose-500 shrink-0' />
                            <a
                              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(act.location)}`}
                              target='_blank'
                              rel='noopener noreferrer'
                              className='hover:underline hover:text-foreground inline-flex items-center gap-1'
                            >
                              <span>{act.location}</span>
                              <ExternalLink className='w-2.5 h-2.5 opacity-60' />
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Itinerary;