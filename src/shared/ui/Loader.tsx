import { useTheme } from '@app/theme/use-theme';
import { ActivityIndicator, View } from 'react-native';

import { Text } from './Text';

type Props = {
  message?: string;
};

export function Loader({ message }: Props) {
  const { colors } = useTheme();

  return (
    <View className="flex-1 items-center justify-center gap-3">
      <ActivityIndicator size="large" color={colors.primary} />
      {message ? (
        <Text variant="caption" className="text-muted">
          {message}
        </Text>
      ) : null}
    </View>
  );
}
