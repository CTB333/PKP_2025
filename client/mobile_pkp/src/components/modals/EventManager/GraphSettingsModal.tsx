import React, {useEffect} from 'react';
import {Portal} from 'react-native-paper';
import ModalTemplate, {ExtendModalTemplateProps} from '../ModalTemplate';
import {ModalHeader} from '../ModalHeader';
import Select, {SelectData} from '../../inputs/Select';
import Spacing from '../../Spacing';
import {
  XAxisType,
  MonthLabels,
  WeekLabels,
} from '../../../hooks/components/useEventManagerGraph';
import Button from '../../buttons/Button';
import Log from '../../../utils/log';

export type GraphSettingsModalProps = ExtendModalTemplateProps & {
  xAxisType: XAxisType;
  month: string;
  week: number;
  setWeek: (v: number) => void;
  setMonth: (v: string) => void;
  setXAxisType: (v: XAxisType) => void;
};

const GraphSettingsModal = ({
  isVisible,
  xAxisType,
  month,
  week,
  setWeek,
  setMonth,
  onDismiss,
  setXAxisType,
}: GraphSettingsModalProps) => {
  return (
    <Portal>
      <ModalTemplate
        isVisible={isVisible}
        onDismiss={onDismiss}
        onCancel={onDismiss}>
        <ModalHeader title="Graph Control" />
        <Select
          value={xAxisType}
          setValue={v => setXAxisType(v as XAxisType)}
          data={Object.keys(XAxisType).map(
            (v): SelectData => ({value: v, label: v}),
          )}
          label="Graph Interval"
        />
        <Spacing vertical={15} />
        {xAxisType !== XAxisType.Monthly && (
          <>
            <Select
              value={month}
              setValue={setMonth}
              data={MonthLabels.map((v): SelectData => ({value: v, label: v}))}
              label="Graph Month"
            />
            <Spacing vertical={15} />
          </>
        )}
        {xAxisType === XAxisType.Daily && (
          <>
            <Select
              value={(week + 1).toString()}
              setValue={v => setWeek(parseInt(v, 10) - 1)}
              data={WeekLabels.map(
                (v, i): SelectData => ({value: (i + 1).toString(), label: v}),
              )}
              label="Month Week"
            />
            <Spacing vertical={15} />
          </>
        )}
        <Button text="Close" onPress={onDismiss} />
      </ModalTemplate>
    </Portal>
  );
};

export default GraphSettingsModal;
