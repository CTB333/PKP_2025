import {View, Pressable} from 'react-native';
import {SelectData} from './Select';
import {
  ActivityIndicator,
  IconButton,
  Modal,
  Portal,
  Text,
  TextInput,
  useTheme,
} from 'react-native-paper';
import STYLES from '../../styles';
import Spacing from '../Spacing';
import {ScrollView} from 'react-native-gesture-handler';
import CONSTANTS from '../../constants/Constants';
import useEditableSelect from '../../hooks/components/useEditableSelect';

type EditableSelectProps = {
  data: SelectData[];
  loading?: boolean;
  label: string;
  value: string;
  setValue: (v: string) => void;
  modalValue: string;
  setModalValue: (v: string) => void;
  onModalOpen?: () => void;
};

const EditableSelect = ({
  data,
  label,
  loading,
  value,
  setValue,
  modalValue,
  setModalValue,
  onModalOpen,
}: EditableSelectProps) => {
  const theme = useTheme();

  const {
    inputRef,
    modalInput,
    isFocused,
    height,

    onLayout,
    onSelect,
    focus,
    unFocus,
  } = useEditableSelect({setValue, setModalValue, onModalOpen});

  return (
    <View>
      <TextInput
        ref={inputRef}
        mode="outlined"
        value={value}
        label={label}
        onFocus={focus}
        multiline
      />

      <Portal>
        <Modal
          contentContainerStyle={[
            {
              backgroundColor: theme.colors.background,
              padding: 20,
              borderRadius: theme.roundness,
            },
          ]}
          style={[{padding: 20}]}
          onDismiss={unFocus}
          visible={isFocused}>
          <View style={[]}>
            <View style={[STYLES.row, STYLES.center]}>
              <TextInput
                style={[{flex: 1}]}
                ref={modalInput}
                mode="outlined"
                value={modalValue}
                onChangeText={setModalValue}
                label={label}
              />
              <Spacing horizontal={5} />
              <View style={[STYLES.center]}>
                <IconButton
                  onPress={unFocus}
                  size={CONSTANTS.icons.size.normal * 1.25}
                  icon={'close'}
                />
              </View>
            </View>

            <Spacing vertical={10} />

            <View style={[{height}]}>
              <ScrollView>
                <View onLayout={onLayout}>
                  {loading ? (
                    <View style={[STYLES.center]}>
                      <Spacing vertical={10} />
                      <ActivityIndicator color={theme.colors.primary} />
                    </View>
                  ) : (
                    data.map((val, index, arr) => {
                      const isSelected = value === val.value;
                      const isLast = index === arr.length - 1;
                      return (
                        <Pressable
                          onPress={() => onSelect(val.value)}
                          key={val.value}
                          style={({pressed}) => [
                            STYLES.border,
                            {
                              padding: 10,
                              borderRadius: theme.roundness * 2,
                              marginBottom: isLast ? undefined : 10,
                              borderColor:
                                pressed || isSelected
                                  ? theme.colors.primary
                                  : theme.colors.secondary,
                            },
                          ]}>
                          {({pressed}) => (
                            <Text
                              style={[
                                pressed || isSelected
                                  ? {color: theme.colors.primary}
                                  : undefined,
                              ]}
                              variant="titleSmall">
                              {val.label}
                            </Text>
                          )}
                        </Pressable>
                      );
                    })
                  )}
                </View>
              </ScrollView>
            </View>
          </View>
        </Modal>
      </Portal>
    </View>
  );
};

export default EditableSelect;
