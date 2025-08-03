import React from 'react';
import {ICardDetails} from '../../interfaces/payment';
import CONSTANTS from '../../constants/Constants';
import {
  ActivityIndicator,
  Icon,
  Surface,
  Text,
  useTheme,
} from 'react-native-paper';
import {Pressable, View} from 'react-native';
import STYLES from '../../styles';
import IconButton from '../buttons/IconButton';

type PaymentMethodCardProps = {
  method: ICardDetails;
  isActive?: boolean;
  loading?: boolean;
  onPress?: () => void;
  onDelete?: () => void;
};

const PaymentMethodCard = ({
  method,
  loading,
  isActive,
  onPress,
  onDelete,
}: PaymentMethodCardProps) => {
  const theme = useTheme();
  return (
    <Pressable style={[{}]} disabled={onPress === undefined} onPress={onPress}>
      {({pressed}) => {
        const color = isActive
          ? theme.colors.background
          : pressed
          ? theme.colors.primary
          : theme.colors.secondary;
        const backgroundColor = isActive
          ? theme.colors.primary
          : theme.colors.surface;
        return (
          <Surface
            style={[
              {
                // opacity: pressed ? 0.8 : 1,
                backgroundColor,
                borderRadius: theme.roundness * 2,
              },
            ]}
            elevation={2}>
            <View
              style={[
                STYLES.border,
                STYLES.row,
                {
                  borderColor: isActive ? theme.colors.secondary : color,
                  padding: 15,
                  backgroundColor,
                  borderRadius: theme.roundness * 2,
                },
              ]}>
              <View style={[STYLES.center, {width: 50, height: 50}]}>
                <Icon
                  color={color}
                  source={'credit-card'}
                  size={CONSTANTS.icons.size.normal * 2}
                />
              </View>
              <View style={[STYLES.flex1, {paddingHorizontal: 10}]}>
                <Text style={[{color}]} variant="titleMedium">
                  {method.cardName}
                </Text>
                <Text style={[{color}]} variant="labelMedium">
                  **** **** **** {method.last4}
                </Text>
                <Text style={[{color}]} variant="labelMedium">
                  Exp. {String(method.expirationMonth).padStart(2, '0')}/
                  {method.expirationYear.toString().slice(2)}
                </Text>
              </View>
              {onDelete && (
                <View
                  // pointerEvents="none"
                  style={[STYLES.center, {width: 50, height: 50, zIndex: 10}]}>
                  {loading ? (
                    <ActivityIndicator color={theme.colors.primary} />
                  ) : (
                    <IconButton
                      activeBgcolor={theme.colors.error}
                      bgcolor={backgroundColor}
                      activeColor={theme.colors.surface}
                      onPress={onDelete}
                      color={
                        isActive ? theme.colors.surface : theme.colors.error
                      }
                      icon={'delete'}
                    />
                  )}
                </View>
              )}
            </View>
          </Surface>
        );
      }}
    </Pressable>
  );
};

export default PaymentMethodCard;
