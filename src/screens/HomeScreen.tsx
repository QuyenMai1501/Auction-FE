import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";
import { auctionApi } from "../api/auctionApi";
import { authApi } from "../api/authApi";
import { getApiErrorMessage } from "../api/client";
import { AppButton } from "../components/AppButton";
import { AuctionCard } from "../components/AuctionCard";
import { EmptyState } from "../components/EmptyState";
import { LoadingState } from "../components/LoadingState";
import { Screen } from "../components/Screen";
import { darkColors } from "../constants/darkColors";
import { spacing } from "../constants/spacing";
import { typography } from "../constants/typography";
import { Auction } from "../types/auction";
import { removeAuthTokens } from "../utils/auth";

export default function HomeScreen() {
  const router = useRouter();
  // const [user, setUser] = useState<User | null>(null);
  const [auctions, setAuctions] = useState<Auction[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchAuctions = async () => {
    try {
      setLoading(true);

      const data = await auctionApi.getLatestAuctions(10);
      // console.log(data);

      setAuctions(data);
    } catch (error: unknown) {
      Alert.alert(
        "Lỗi",
        getApiErrorMessage(error, "Không thể tải danh sách auction."),
      );
    } finally {
      setLoading(false);
    }
  };

  // useEffect(() => {
  //   let mounted = true;

  //   const fetchMe = async () => {
  //     try {
  //       const currentUser = await authApi.me();

  //       if (mounted) {
  //         setUser(currentUser);
  //       }
  //     } catch (error: unknown) {
  //       if (isUnauthorizedError(error)) {
  //         await removeAuthTokens();

  //         Alert.alert("Phiên đăng nhập hết hạn", "Vui lòng đăng nhập lại.");
  //         router.replace("/login");

  //         return;
  //       }

  //       Alert.alert(
  //         "Lỗi",
  //         getApiErrorMessage(error, "Không thể lấy thông tin user."),
  //       );
  //     } finally {
  //       if (mounted) {
  //         setLoading(false);
  //       }
  //     }
  //   };

  //   void fetchMe();

  //   return () => {
  //     mounted = false;
  //   };
  // }, [router]);

  useEffect(() => {
    void fetchAuctions();
  }, []);

  const handleLogout = async () => {
    try {
      await authApi.logout();
    } catch {
    } finally {
      await removeAuthTokens();
      router.replace("/login");
    }
  };

  if (loading) {
    return (
      <Screen>
        <LoadingState message="Đang tải thông tin tài khoản..." />
      </Screen>
    );
  }

  return (
    <Screen scroll>
      <View style={styles.header}>
        <Text style={styles.eyeBrow}>Premium Mobile Auction</Text>
        <Text style={styles.title}>Auction House</Text>
        <Text style={styles.subtitle}>
          Discover live auction, place secure bids, and track your favorite
          items.
        </Text>
      </View>

      {/* <View style={styles.quickActions}>
        <Card style={styles.quickCard}>
          <Text style={styles.quickNumbers}>24</Text>
          <Text style={styles.quickLabels}>Live Auctions</Text>
        </Card>
        <Card style={styles.quickCard}>
          <Text style={styles.quickNumbers}>8</Text>
          <Text style={styles.quickLabels}>Ending soon</Text>
        </Card>
      </View> */}

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Latest Auctions</Text>
        <Text style={styles.sectionLink}>View All</Text>
      </View>

      {auctions.length === 0 ? (
        <EmptyState
          title="No auction yet"
          message="Create your auction from postman"
        />
      ) : (
        auctions.map((auction) => (
          <AuctionCard
            key={auction.id}
            auction={auction}
            onPress={() =>
              Alert.alert(
                "This function is coming soon. When user click on, will redirect to auction details screen",
              )
            }
          />
        ))
      )}

      <AppButton title="Refresh" onPress={fetchAuctions} variant="ghost" />
      <AppButton title="Logout" onPress={handleLogout} variant="danger" />
    </Screen>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    color: darkColors.text,
    fontSize: typography.subheading,
    fontWeight: "900",
  },
  sectionLink: {
    color: darkColors.primary,
    fontSize: typography.caption,
    fontWeight: "900",
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: spacing.md,
  },
  quickActions: {
    flexDirection: "row",
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  quickCard: {
    flex: 1,
  },
  quickNumbers: {
    color: darkColors.text,
    fontSize: typography.heading,
    fontWeight: "900",
  },
  quickLabels: {
    color: darkColors.muted,
    fontSize: typography.caption,
    marginTop: spacing.xs,
  },
  eyeBrow: {
    color: darkColors.primary,
    fontSize: typography.caption,
    fontWeight: "900",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: spacing.sm,
  },
  content: {
    justifyContent: "center",
  },
  header: {
    marginBottom: spacing.xl,
  },
  title: {
    color: darkColors.text,
    fontSize: typography.title,
    fontWeight: "900",
  },
  subtitle: {
    color: darkColors.muted,
    fontSize: typography.body,
    marginTop: spacing.sm,
  },
  card: {
    marginBottom: spacing.lg,
  },
  cardTitle: {
    color: darkColors.text,
    fontSize: typography.subheading,
    fontWeight: "800",
    marginBottom: spacing.sm,
  },
  text: {
    color: darkColors.muted,
    fontSize: typography.body,
    lineHeight: 24,
  },
});
