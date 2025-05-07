import React from 'react';
import {View} from 'react-native';
import DateInput from './DateInput';
import useEventDateInput from '../../hooks/components/useEventDateInput';
import STYLES from '../../styles';
import Icon, {IconType} from '../buttons/Icon';
import Spacing from '../Spacing';
import FormHeader from '../FormHeader';
import {ICreateDate} from '../../interfaces/dates';

type EventDateInputV2Props = {
  date?: ICreateDate;
  lastDate?: ICreateDate;

  header?: string;
  showAdd?: boolean;
  showRemove?: boolean;
  index?: number;
  hidden?: boolean;

  onChange: (date: ICreateDate, index: number) => void;
  onAdd?: () => void;
  onSub?: () => void;
};

const EventDateInputV2 = ({
  date,
  lastDate,
  header,
  index,
  showAdd,
  showRemove,
  hidden,
  onChange,
  onAdd,
  onSub,
}: EventDateInputV2Props) => {
  const {start, end, setStart, setEnd} = useEventDateInput({
    date,
    lastDate,
    index,
    hidden,
    onChange,
  });

  if (hidden) return <View />;

  return (
    <View>
      {header && <FormHeader title={header} />}

      <DateInput value={start} setValue={setStart} label="Start Time" />
      <Spacing vertical={10} />

      <DateInput value={end} setValue={setEnd} label="End Time" />
      <Spacing vertical={10} />

      {(showAdd || showRemove) && (
        <View style={[STYLES.row, STYLES.center, STYLES.space]}>
          <Icon
            hidden={!showRemove}
            type={IconType.Error}
            icon={'trash-can'}
            onPress={onSub}
          />
          <Icon hidden={!showAdd} icon={'plus'} onPress={onAdd} />
        </View>
      )}
      <Spacing vertical={10} />
    </View>
  );
};

export default EventDateInputV2;
