import { View } from 'react-native';

import { Button } from './Button';
import { Text } from './Text';

type Props = {
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
};

export function EmptyState({ title, description, actionLabel, onAction }: Props) {
  return (
    <View className="flex-1 items-center justify-center gap-3 px-6 py-12">
      <Text variant="heading3" className="text-center">
        {title}
      </Text>
      {description ? (
        <Text variant="body" className="text-center text-muted">
          {description}
        </Text>
      ) : null}
      {actionLabel && onAction ? (
        <Button
          label={actionLabel}
          variant="secondary"
          onPress={onAction}
          className="mt-2"
        />
      ) : null}
    </View>
  );
}
