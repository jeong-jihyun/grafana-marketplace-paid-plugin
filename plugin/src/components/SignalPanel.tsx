import React, { useCallback, useMemo } from 'react';
import {
  dateTimeFormat,
  getFieldDisplayName,
  getValueFormat,
  formattedValueToString,
  LoadingState,
  type DataFrame,
  type PanelProps,
} from '@grafana/data';
import { useTheme2 } from '@grafana/ui';
import { receive } from '../core/receive';
import type { PanelOptions } from '../types';
import { SignalView } from '../view/SignalView';

export function SignalPanel({ data, options, width, height, timeZone }: PanelProps<PanelOptions>) {
  const theme = useTheme2();
  const received = useMemo(
    () => receive(data.series, options, (field, frame) => getFieldDisplayName(field, frame as DataFrame, data.series)),
    [data.series, options]
  );
  const { points, unit, decimals } = received;
  const longRange = points.length > 1 && points[points.length - 1].t - points[0].t > 24 * 3600 * 1000;
  const formatTime = useCallback(
    (t: number) => dateTimeFormat(t, { timeZone, format: longRange ? 'MM-DD HH:mm' : 'HH:mm' }),
    [timeZone, longRange]
  );
  const formatValue = useCallback(
    (v: number) => formattedValueToString(getValueFormat(unit)(v, decimals)),
    [unit, decimals]
  );
  const c = theme.colors;
  const lang =
    options.language === 'ko' || options.language === 'en'
      ? options.language
      : navigator.language.startsWith('ko')
        ? 'ko'
        : 'en';

  return (
    <SignalView
      data={received}
      width={width}
      height={height}
      lang={lang}
      loading={data.state === LoadingState.Loading}
      formatTime={formatTime}
      formatValue={formatValue}
      colors={{
        text: c.text.primary,
        strong: c.text.maxContrast,
        muted: c.text.secondary,
        line: c.border.weak,
        surface: c.background.primary,
        observed: theme.visualization.getColorByName(theme.isDark ? 'light-blue' : 'dark-blue'),
        baseline: theme.visualization.getColorByName(theme.isDark ? 'orange' : 'dark-orange'),
      }}
    />
  );
}
