import React, { ReactElement } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useRoute } from '@react-navigation/native';
import { colors } from '../colors';
import { ErrorBoundary } from '../components/ErrorBoundary';
import Loader from '../components/Loader';
import { useLotteryDetails } from '../hooks/useLotteryDetails';
import { Lottery, LotteryDetailsRouteProp } from '../types';
import { LotteryDetailsError } from './LotteryDetailsError';

/* ----- DATA PROVIDER ----- */

interface LotteryDetailsDataProviderProps {
  children: (lotteryDetails: Lottery) => ReactElement | null;
  lotteryId: string;
}

const LotteryDetailsDataProvider = ({
  children,
  lotteryId,
}: LotteryDetailsDataProviderProps) => {
  const { data, loading, error } = useLotteryDetails(lotteryId);

  if (loading) return <Loader />;
  if (error) {
    throw new Error(error);
  }

  return data ? children(data) : null;
};

/* ----- VIEW ----- */

interface LotteryDetailsViewProps {
  lottery: Lottery;
}

const LotteryDetailsView = ({ lottery }: LotteryDetailsViewProps) => {
  const statusColor =
    lottery.status === 'running'
      ? colors.buttonSecondary
      : lottery.status === 'finished'
        ? colors.danger
        : colors.primary;

  return (
    <View style={styles.container}>
      <Text style={styles.screenTitle}>Lottery Details</Text>

      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.label}>Name</Text>
          <Text style={styles.value}>{lottery.name}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Prize</Text>
          <Text style={styles.value}>{lottery.prize}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Status</Text>
          <View
            style={[
              styles.statusBadge,
              {
                backgroundColor: statusColor,
              },
            ]}
          >
            <Text style={styles.statusText}>{lottery.status}</Text>
          </View>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Type</Text>
          <Text style={styles.value}>{lottery.type}</Text>
        </View>
      </View>
    </View>
  );
};

export const LotteryDetails = () => {
  const route = useRoute<LotteryDetailsRouteProp>();
  const fallback = <LotteryDetailsError />;

  return (
    <ErrorBoundary fallback={fallback}>
      <LotteryDetailsDataProvider lotteryId={route.params.id}>
        {(lotteryDetails) => <LotteryDetailsView lottery={lotteryDetails} />}
      </LotteryDetailsDataProvider>
    </ErrorBoundary>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.secondary,
    paddingHorizontal: 16,
    paddingTop: 24,
  },
  screenTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.primary,
    marginBottom: 20,
  },
  card: {
    backgroundColor: colors.secondary,
    borderColor: colors.borderColor,
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    gap: 14,
  },
  row: {
    borderBottomColor: colors.borderColor,
    borderBottomWidth: 1,
    paddingBottom: 12,
  },
  label: {
    fontSize: 14,
    color: colors.primary,
    opacity: 0.65,
    marginBottom: 4,
  },
  value: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primary,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  statusText: {
    color: colors.secondary,
    fontWeight: '700',
    textTransform: 'capitalize',
  },
});
