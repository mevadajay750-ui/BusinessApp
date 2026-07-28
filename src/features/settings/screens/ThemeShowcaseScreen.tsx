import { useLocale } from '@app/hooks/useLocale';
import { spacing } from '@app/theme/spacing';
import type { TypographyVariant } from '@app/theme/typography';
import { useNavigation } from '@react-navigation/native';
import { Badge, Button, Card, EmptyState, Header, Input, Screen, Text } from '@shared/ui';
import type { ReactNode } from 'react';
import { View } from 'react-native';

const colorSwatches: { name: string; className: string }[] = [
  { name: 'primary', className: 'bg-primary' },
  { name: 'secondary', className: 'bg-secondary' },
  { name: 'background', className: 'bg-background border border-border' },
  { name: 'surface', className: 'bg-surface border border-border' },
  { name: 'card', className: 'bg-card border border-border' },
  { name: 'border', className: 'bg-border' },
  { name: 'text-primary', className: 'bg-text-primary' },
  { name: 'text-secondary', className: 'bg-text-secondary' },
  { name: 'muted', className: 'bg-muted' },
  { name: 'success', className: 'bg-success' },
  { name: 'warning', className: 'bg-warning' },
  { name: 'danger', className: 'bg-danger' },
  { name: 'info', className: 'bg-info' },
];

const typographyVariants: TypographyVariant[] = [
  'display',
  'heading1',
  'heading2',
  'heading3',
  'title',
  'body',
  'caption',
  'label',
  'button',
  'invoiceAmount',
];

export function ThemeShowcaseScreen() {
  const { t } = useLocale();
  const navigation = useNavigation();

  return (
    <Screen scrollable>
      <Header
        title={t('showcase.title')}
        subtitle={t('showcase.subtitle')}
        onBack={() => navigation.goBack()}
      />

      <Section title={t('showcase.colors')}>
        <View className="flex-row flex-wrap gap-2">
          {colorSwatches.map(({ name, className }) => (
            <View className="w-[30%] items-center gap-1">
              <View className={`h-12 w-full rounded-sm ${className}`} />
              <Text variant="caption" className="text-center">
                {name}
              </Text>
            </View>
          ))}
        </View>
      </Section>

      <Section title={t('showcase.invoiceColors')}>
        <View className="flex-row flex-wrap gap-2">
          <Badge label="Paid" variant="paid" />
          <Badge label="Pending" variant="pending" />
          <Badge label="Overdue" variant="overdue" />
          <Badge label="Draft" variant="draft" />
          <Badge label="Cancelled" variant="cancelled" />
        </View>
      </Section>

      <Section title={t('showcase.typography')}>
        <Text variant="caption" className="mb-2">
          {t('showcase.englishSample')}
        </Text>
        {typographyVariants.map(variant => (
          <Text variant={variant} className="mb-2">
            {variant} — Business clarity for daily billing
          </Text>
        ))}
        <Text variant="caption" className="mb-2 mt-4">
          {t('showcase.gujaratiSample')}
        </Text>
        <Text variant="body" className="mb-2">
          {t('showcase.gujaratiBody')}
        </Text>
        <Text variant="heading2">{t('showcase.gujaratiHeading')}</Text>
      </Section>

      <Section title={t('showcase.invoiceAmount')}>
        <Card>
          <Text variant="caption">{t('billing.amount')}</Text>
          <Text variant="invoiceAmount" className="mt-1 text-analytics-revenue">
            ₹1,24,500.00
          </Text>
          <Text variant="caption" className="mt-2 text-muted">
            {t('showcase.tabularHint')}
          </Text>
        </Card>
      </Section>

      <Section title={t('showcase.components')}>
        <View className="gap-3">
          <Button label={t('showcase.primaryButton')} variant="primary" />
          <Button label={t('showcase.secondaryButton')} variant="secondary" />
          <Button label={t('showcase.ghostButton')} variant="ghost" />
          <Input
            label={t('customers.name')}
            placeholder={t('showcase.inputPlaceholder')}
          />
          <Card>
            <Text variant="heading3">{t('showcase.cardTitle')}</Text>
            <Text variant="body" className="mt-1">
              {t('showcase.cardBody')}
            </Text>
          </Card>
        </View>
      </Section>

      <Section title={t('showcase.spacing')}>
        <View className="gap-2">
          {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map(key => (
            <View className="flex-row items-center gap-3">
              <View
                className="h-4 rounded-xs bg-primary"
                style={{ width: spacing[key] }}
              />
              <Text variant="caption">
                {key}: {spacing[key]}px
              </Text>
            </View>
          ))}
          <View className="mt-2 min-h-touch items-center justify-center rounded-md bg-secondary">
            <Text variant="label">{t('showcase.touchTarget')}</Text>
          </View>
        </View>
      </Section>

      <Section title={t('showcase.emptyState')}>
        <EmptyState
          title={t('common.empty')}
          description={t('showcase.emptyDescription')}
          actionLabel={t('common.retry')}
          onAction={() => undefined}
        />
      </Section>
    </Screen>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View className="mb-6">
      <Text variant="heading3" className="mb-3">
        {title}
      </Text>
      {children}
    </View>
  );
}
