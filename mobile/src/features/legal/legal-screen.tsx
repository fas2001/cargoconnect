import { StyleSheet, Text } from 'react-native';

import { Banner, Card, Screen, textStyles } from '@/components/ui';
import { Colors, Fonts, FontSize } from '@/constants/theme';
import { getLanguage, t } from '@/i18n';

import { LEGAL_UPDATED_ON, legalContent, publisher, publisherComplete } from './content';

export function LegalScreen({ page }: { page: 'terms' | 'privacy' }) {
  const contact = [publisher.name, publisher.address, publisher.email, publisher.phone].filter(Boolean).join('\n');
  return (
    <Screen edges={['bottom']}>
      <Text style={textStyles.caption}>{t('Dernière mise à jour : {date}', { date: LEGAL_UPDATED_ON })}</Text>
      {publisherComplete ? null : (
        <Banner message={t("Document provisoire : l'identité et les coordonnées de l'éditeur seront ajoutées avant le lancement.")} />
      )}
      {legalContent[page][getLanguage()].map((section) => (
        <Card key={section.title}>
          <Text accessibilityRole="header" style={styles.title}>
            {section.title}
          </Text>
          <Text style={styles.body}>{section.body}</Text>
        </Card>
      ))}
      {contact ? (
        <Card>
          <Text accessibilityRole="header" style={styles.title}>
            {t('Nous contacter')}
          </Text>
          <Text selectable style={styles.body}>
            {contact}
          </Text>
          {publisher.cndp ? <Text style={textStyles.caption}>{t('Déclaration CNDP : {number}', { number: publisher.cndp })}</Text> : null}
        </Card>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: FontSize.body, fontFamily: Fonts.bold, color: Colors.text },
  body: { fontSize: FontSize.body, fontFamily: Fonts.regular, color: Colors.text, lineHeight: 24 },
});
