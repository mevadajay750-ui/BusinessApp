import { ActivityIndicator, View } from 'react-native';

import { Text } from './Text';

type Props = {
  message?: string;
};

export function Loader({ message }: Props) {
  return (
    <View className="flex-1 items-center justify-center gap-3">
      <ActivityIndicator size="large" color="#2563eb" />
      {message ? <Text variant="bodySm">{message}</Text> : null}
    </View>
  );
}
