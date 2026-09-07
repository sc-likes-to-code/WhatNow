'use client';

import React from 'react';
import { RecoveryDeadline } from '@/types/recovery';
import { VerifiedSourceBadge } from '@/components/emergency/VerifiedSourceBadge';
import { getSourceById } from '@/data/sources';
import { createGoogleCalendarUrl, buildGoogleCalendarDescription } from '@/lib/google-calendar';
import { Clock, ShieldCheck, AlertCircle, Calendar, ExternalLink } from 'lucide-react';

interface DeadlineTrackerCardProps {
  deadlines: RecoveryDeadline[];
  scenarioSlug: string;
  scenarioTitle?: string;
}

export const DeadlineTrackerCard: React.FC<DeadlineTrackerCardProps> = ({
  deadlines,
  scenarioSlug,
  scenarioTitle = 'Emergency Guide',
}) => {
  if (!deadlines || deadlines.length === 0) {
    return (
      <div className="p-6 rounded-2xl bg-stone-50 border border-stone-200 text-stone-600 text-sm text-center">
        <Clock className="w-8 h-8 mx-auto text-stone-400 mb-2" />
        <p className="font-semibold text-stone-800">No fixed statutory deadlines detected.</p>
        <p className="text-xs text-stone-500 mt-1">Check official sources for local reporting timeframes.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-bold text-stone-500 uppercase tracking-wider">
          Scenario Deadlines & Official Timeframes
        </h3>
      </div>

      {deadlines.map((dl) => {
        // Build Google Calendar URL if a valid deadline date/time is available
        let googleCalendarUrl: string | undefined = undefined;

        if (dl.deadlineType !== 'UNKNOWN_VARIABLE') {
          const now = new Date();
          // Suggest 9:00 AM local time tomorrow or in 1-3 days depending on deadline
          const eventDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 9, 0, 0);

          const eventTitle = `${dl.title} — ${scenarioTitle}`;
          const eventDescription = buildGoogleCalendarDescription({
            actionTitle: dl.title,
            scenarioTitle,
            scenarioSlug,
            note: dl.verificationNote || dl.fixedDeadline || dl.userDerivedRule,
          });

          googleCalendarUrl = createGoogleCalendarUrl({
            title: eventTitle,
            description: eventDescription,
            startDate: eventDate,
            durationMinutes: 30,
          });
        }

        return (
          <div
            key={dl.id}
            className="bg-white rounded-2xl p-5 border border-stone-200 shadow-soft-sm hover:border-amber-300 transition-all space-y-3"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="space-y-2 flex-1">
                <div className="flex items-center flex-wrap gap-2">
                  <h4 className="text-base font-bold text-charcoal-900">{dl.title}</h4>

                  {/* Deadline Type Badge */}
                  {dl.deadlineType === 'VERIFIED_FIXED' && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300">
                      <ShieldCheck className="w-3 h-3 text-emerald-700" />
                      Verified deadline
                    </span>
                  )}

                  {dl.deadlineType === 'USER_DERIVED' && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300">
                      <Clock className="w-3 h-3 text-amber-700" />
                      Calculated from your information
                    </span>
                  )}

                  {dl.deadlineType === 'UNKNOWN_VARIABLE' && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-stone-100 text-stone-700 border border-stone-300">
                      <AlertCircle className="w-3 h-3 text-stone-500" />
                      Check official source for deadline
                    </span>
                  )}
                </div>

                <p className="text-xs text-stone-600 leading-relaxed">{dl.description}</p>

                {/* Explicit fixed/derived text */}
                {dl.fixedDeadline && (
                  <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-950">
                    Timeframe: {dl.fixedDeadline}
                  </div>
                )}

                {dl.userDerivedRule && (
                  <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-950">
                    Target Rule: {dl.userDerivedRule}
                  </div>
                )}

                {/* Verification note */}
                {dl.verificationNote && (
                  <div className="flex items-start gap-1.5 text-xs text-stone-600 bg-warm-50 p-2.5 rounded-xl border border-stone-200">
                    <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>{dl.verificationNote}</span>
                  </div>
                )}

                {/* Linked Phase 3 Source */}
                {dl.sourceId && getSourceById(dl.sourceId) && (
                  <div className="pt-1">
                    <VerifiedSourceBadge source={getSourceById(dl.sourceId)!} />
                  </div>
                )}
              </div>

              {/* Google Calendar Integration Action */}
              {googleCalendarUrl && (
                <div className="shrink-0 self-start sm:self-center">
                  <a
                    href={googleCalendarUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-charcoal-900 font-bold text-xs shadow-soft-sm transition-all active:scale-95 whitespace-nowrap"
                  >
                    <Calendar className="w-4 h-4 text-charcoal-900" />
                    <span>+ Add to Google Calendar</span>
                    <ExternalLink className="w-3 h-3 ml-0.5 opacity-80" />
                  </a>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
