import { FieldConfigProperty, FieldType, PanelPlugin } from '@grafana/data';
import { SignalPanel } from './components/SignalPanel';
import type { PanelOptions } from './types';

export const plugin = new PanelPlugin<PanelOptions>(SignalPanel)
  // 이것이 없으면 Grafana가 단위·소수점·이름 설정을 패널에 넘겨주지 않는다
  .useFieldConfig({
    // 아직 쓰지 않는 설정은 숨겨, 눌러도 변화가 없는 칸이 보이지 않게 한다
    disableStandardOptions: [
      FieldConfigProperty.Min,
      FieldConfigProperty.Max,
      FieldConfigProperty.FieldMinMax,
      FieldConfigProperty.NoValue,
      FieldConfigProperty.Thresholds,
      FieldConfigProperty.Mappings,
      FieldConfigProperty.Links,
      FieldConfigProperty.Actions,
      FieldConfigProperty.Color,
      FieldConfigProperty.Filterable,
    ],
  })
  .setPanelOptions((builder) =>
    builder
      .addFieldNamePicker({
        path: 'timeField',
        name: 'Time field / 시간 항목',
        description: 'Empty: the first time field',
        category: ['Data / 데이터'],
        settings: { filter: (f) => f.type === FieldType.time },
      })
      .addFieldNamePicker({
        path: 'valueField',
        name: 'Value field / 측정값 항목',
        description: 'Empty: the first numeric field',
        category: ['Data / 데이터'],
        settings: { filter: (f) => f.type === FieldType.number },
      })
      .addFieldNamePicker({
        path: 'baselineField',
        name: 'Baseline field / 기준값 항목',
        description: 'Empty: a numeric field whose name contains "baseline" or "threshold"',
        category: ['Baseline / 기준'],
        settings: { filter: (f) => f.type === FieldType.number },
      })
      .addNumberInput({
        path: 'threshold',
        name: 'Single baseline / 숫자 하나로 정한 기준',
        description: 'Used only when the data has no baseline field',
        category: ['Baseline / 기준'],
      })
      .addRadio({
        path: 'language',
        name: 'Language / 언어',
        defaultValue: 'auto',
        category: ['Display / 표시'],
        settings: {
          options: [
            { value: 'auto', label: 'Auto' },
            { value: 'ko', label: '한국어' },
            { value: 'en', label: 'English' },
          ],
        },
      })
  );
