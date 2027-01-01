"use client";

import {
  ContributionGraph,
  ContributionGraphCalendar,
  ContributionGraphBlock,
  ContributionGraphFooter,
  ContributionGraphTotalCount,
  ContributionGraphLegend,
} from "@/components/kibo-ui/contribution-graph";

type Activity = {
  date: string;
  count: number;
  level: number;
};

export default function GithubActivity({
  data,
}: {
  data: Activity[];
}) {
  return (
    <ContributionGraph className="w-full" data={data} blockSize={12} blockMargin={5} fontSize={13} labels={{ totalCount: "{{count}} contributions" }}>
      <ContributionGraphCalendar className="[direction:rtl] [&>svg]:[direction:ltr] [&>svg]:h-auto [&>svg]:w-full [&>svg]:min-w-[580px]">
        {({ activity, dayIndex, weekIndex }) => (
          <ContributionGraphBlock
            activity={activity}
            dayIndex={dayIndex}
            weekIndex={weekIndex}
          />
        )}
      </ContributionGraphCalendar>

      <ContributionGraphFooter className="flex-wrap gap-2 text-muted-foreground">
        <ContributionGraphTotalCount />
        <ContributionGraphLegend />
      </ContributionGraphFooter>
    </ContributionGraph>
  );
}
