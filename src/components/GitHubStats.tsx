'use client';

import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, LoaderCircle } from 'lucide-react';

interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

interface ContributionResponse {
  year: number;
  total: number;
  contributions: ContributionDay[];
}

const MIN_YEAR = 2022;

const monthFormatter = new Intl.DateTimeFormat('en', { month: 'short', timeZone: 'UTC' });

function buildCalendar(year: number, days: ContributionDay[]) {
  const byDate = new Map(days.map((day) => [day.date, day]));
  const start = new Date(Date.UTC(year, 0, 1));
  const end = new Date(Date.UTC(year, 11, 31));
  const months = new Map<string, number>();
  const cells: (ContributionDay | null)[] = [];

  for (let i = 0; i < start.getUTCDay(); i++) cells.push(null);
  for (const cursor = new Date(start); cursor <= end; cursor.setUTCDate(cursor.getUTCDate() + 1)) {
    const date = cursor.toISOString().slice(0, 10);
    const day = byDate.get(date) ?? { date, count: 0, level: 0 };
    cells.push(day);
    const month = monthFormatter.format(cursor);
    months.set(month, (months.get(month) ?? 0) + day.count);
  }
  while (cells.length % 7 !== 0) cells.push(null);

  let previousMonth = '';
  const weeks = Array.from({ length: cells.length / 7 }, (_, index) => {
    const days = cells.slice(index * 7, index * 7 + 7);
    const firstDay = days.find((day) => day !== null);
    const month = firstDay ? monthFormatter.format(new Date(firstDay.date)) : '';
    const label = month === previousMonth ? '' : month;
    previousMonth = month;
    return { month: label, days };
  });
  const summary = Array.from(months, ([month, count]) => `${month} ${count}`).join(', ');
  return { weeks, summary };
}

export function GitHubStats() {
  const currentYear = new Date().getUTCFullYear();
  const years = Array.from({ length: currentYear - MIN_YEAR + 1 }, (_, index) => currentYear - index);
  const [selectedYear, setSelectedYear] = useState(currentYear);
  const [data, setData] = useState<ContributionResponse | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    fetch(`/api/github/contributions?year=${selectedYear}`, { signal })
      .then(async (response) => {
        if (!response.ok) throw new Error('Contribution request failed');
        return response.json() as Promise<ContributionResponse>;
      })
      .then((result) => {
        if (!signal.aborted) setData(result);
      })
      .catch(() => {
        if (!signal.aborted) setFailed(true);
      });

    return () => controller.abort();
  }, [selectedYear]);

  const calendar = useMemo(
    () => data && buildCalendar(data.year, data.contributions),
    [data],
  );

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 id="github-activity" className="text-3xl font-semibold tracking-tight">GitHub activity</h2>
        <a
          href="https://github.com/OchiengPaul442"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-sm font-medium text-[var(--color-accent)] hover:underline"
        >
          View GitHub profile <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
      <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
        <p role="status" className="text-[var(--color-text-secondary)]">
          {failed
            ? `Contribution history unavailable for ${selectedYear}.`
            : data
              ? `${data.total.toLocaleString('en-US')} contributions in ${selectedYear}`
              : `Loading contributions for ${selectedYear}…`}
        </p>
        <div role="group" aria-label="Contribution year" className="flex flex-wrap gap-1">
          {years.map((year) => (
            <button
              key={year}
              type="button"
              aria-pressed={selectedYear === year}
              onClick={() => {
                if (year === selectedYear) return;
                setFailed(false);
                setData(null);
                setSelectedYear(year);
              }}
              className="rounded-md px-3 py-2 text-sm font-medium text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-tertiary)] aria-pressed:bg-[var(--color-accent)] aria-pressed:text-[var(--color-accent-text)]"
            >
              {year}
            </button>
          ))}
        </div>
      </div>

      {calendar ? (
        <div
          className="github-calendar-scroll mt-5"
          role="region"
          aria-label={`${selectedYear} GitHub contribution calendar`}
          tabIndex={0}
        >
          <div
            className="github-calendar-weeks"
            role="img"
            aria-label={`Contributions by month in ${selectedYear}: ${calendar.summary}.`}
          >
            {calendar.weeks.map(({ month, days }, index) => (
              <div key={index} className="github-calendar-week">
                <span className="github-calendar-month">{month}</span>
                {days.map((day, dayIndex) => (
                  <span
                    key={day?.date ?? dayIndex}
                    title={day ? `${day.count} contribution${day.count === 1 ? '' : 's'} on ${day.date}` : undefined}
                    className={`github-calendar-cell level-${day?.level ?? 0}`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-5 flex min-h-40 items-center justify-center rounded-lg border border-[var(--color-border)]">
          {failed ? (
            <a
              className="p-4 text-[var(--color-accent)] underline underline-offset-4"
              href={`https://github.com/users/OchiengPaul442/contributions?from=${selectedYear}-01-01&to=${selectedYear}-12-31`}
              target="_blank"
              rel="noopener noreferrer"
            >
              View {selectedYear} contributions on GitHub
            </a>
          ) : (
            <LoaderCircle className="h-6 w-6 animate-spin text-[var(--color-accent)]" aria-hidden="true" />
          )}
        </div>
      )}
      {calendar && (
        <div className="mt-3 flex items-center justify-end gap-1 text-xs text-[var(--color-text-tertiary)]" aria-hidden="true">
          Less
          {[0, 1, 2, 3, 4].map((level) => (
            <span key={level} className={`github-calendar-cell level-${level}`} />
          ))}
          More
        </div>
      )}
    </div>
  );
}
