import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={{ paddingBottom: insets.bottom + 40 }}
        showsVerticalScrollIndicator={false}
      >
        {/* BEGIN: HeaderGrid (Hero Section with Mosaic) */}
        <View style={[styles.heroContainer, { paddingTop: Math.max(insets.top, 12) }]}>
          {/* Workout Mosaic Grid */}
          <View style={styles.gridContainer}>
            {/* Column 1 */}
            <View style={styles.gridColumn}>
              <View style={styles.gridImageSmallContainer}>
                <Image
                  alt="Meditation"
                  style={styles.gridImage}
                  source={{
                    uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCJbNF-g8h4ORbM8LsyMXK0q4VKZ1bTZGGCl6fkaZ94i3fZ0mKoC8GEIZZsgYm89f7WEdYhl_ykN_hqgu2RhWgrnWpaiZn6__MG33TsoKrExyUcRAoMwprbRVNBD3MMy_GO7f9-PyDBp1nY9r2-EFE50Izn2rTZ6VhIaR1R1QB3fXyldbte7oQPq6qlR7vGEaLjRVoBJT-jraX8GAXZSCWt_OOM3URbiKk-8DUj8cm8rSQRdZbj75EGmg',
                  }}
                />
              </View>
              <View style={styles.gridImageLargeContainer}>
                <Image
                  alt="Trainer 1"
                  style={styles.gridImage}
                  source={{
                    uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDRbDw5gKt5KZdnNOSXaebzG7PgsgXtEwyZrlNYinY59XTjivnLyOTghZr2m_tHJgTHT2UnTwBe2tRZQj5SzQCILRTSujZMoSVAva2mmIf-8ph9aB-L0EKdQ0IAjCfkLDpHtWRyKHq9-boCZuKnCKIhGo68zOt96D5V4SNxP113QnLbhi_fGqt2QWNbM02P3CAkzcOe10xgedKhdWrnGzq2cTZGw6hrTvHmB1M_Ijc5TxX0b9b4VHlTeA',
                  }}
                />
              </View>
            </View>

            {/* Column 2 */}
            <View style={styles.gridColumn}>
              <View style={styles.gridImageSmallContainer}>
                <Image
                  alt="Yoga"
                  style={styles.gridImage}
                  source={{
                    uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCnw26SkgIGxD4_yTbzU16l3yKARAD9d-7M1miGL_XGbd70IjCBWrpALP4D_jvJQJ-T_Qb7AOdil4HzIfwiyHAYa3nXHta4SKAu-uUs7pASekgGSO5b852MFyupFBzq_qALVSQlTTlYuqAloawj9CcusnNWfdGLKKZAgIx8Y0xuNb9vyORF6gBR3zahczYl44xSqwImnyUdc0FgeGKP-peuMdm7AgEJSdK18cfOhT4pCQ0Kan7O4QwfvQ',
                  }}
                />
              </View>
              <View style={styles.gridImageLargeContainer}>
                <Image
                  alt="Trainer 2"
                  style={styles.gridImage}
                  source={{
                    uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC6j_0B9lvt1m45Ng6pI9OC2eFK4oO5Dg-PvgDgdWN7xk3sRgPRSKmlKVxqhsppGkGSHdb6IPrhTMwx15MO3rGRIOF1DVwHnkqkgYazeuB4ysc85qo9yyDPLGbyfe-yY58RmIGntz3TjAboohamY2o4syW_uhbQu_As43kgZQHjkax6ySy8gNk2eQHhiMiC1fu2h_Tt8EwhmDAjUdQmend16LSatc_WmBkTfOEhxnaMDeufvmLO9RdvYQ',
                  }}
                />
              </View>
            </View>
          </View>

          {/* Floating text & CTA overlay with Gradient */}
          <LinearGradient
            colors={['rgba(0,0,0,0.1)', 'rgba(0,0,0,0.4)', 'rgba(0,0,0,0.95)']}
            locations={[0, 0.3, 0.9]}
            style={styles.heroOverlay}
          >
            {/* Fitness+ Logo */}
            <View style={styles.logoRow}>
              <Ionicons name="logo-apple" size={24} color="#ffffff" style={styles.appleLogo} />
              <Text style={styles.logoText}>Fitness+</Text>
            </View>

            {/* Title */}
            <Text style={styles.heroTitle}>
              Dùng thử 1 tháng{'\n'}miễn phí
            </Text>

            {/* Subdescription */}
            <Text style={styles.heroDescription}>
              Rèn luyện thể chất và tinh thần với các bài tập và thiền định được thiết kế cho mọi cấp độ.
            </Text>

            {/* CTA Button */}
            <TouchableOpacity style={styles.ctaButton} activeOpacity={0.9}>
              <Text style={styles.ctaButtonText}>Dùng thử miễn phí</Text>
            </TouchableOpacity>

            {/* Pricing details */}
            <Text style={styles.pricingText}>
              Miễn phí 1 tháng, sau đó với giá 69.000 đ/tháng.
            </Text>

            {/* Annual link */}
            <TouchableOpacity activeOpacity={0.7}>
              <Text style={styles.annualLinkText}>
                Hoặc dùng thử gói hàng năm và tiết kiệm
              </Text>
            </TouchableOpacity>
          </LinearGradient>
        </View>
        {/* END: HeaderGrid */}

        {/* BEGIN: Categories */}
        <View style={styles.categoriesSection}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesScrollContainer}
          >
            {/* Category: Strength */}
            <TouchableOpacity style={styles.categoryButton} activeOpacity={0.7}>
              <Ionicons name="flash" size={20} color="#ffffff" />
              <Text style={styles.categoryButtonText}>THỂ LỰC</Text>
            </TouchableOpacity>

           
          </ScrollView>
        </View>
        {/* END: Categories */}

        {/* BEGIN: NewWorkouts */}
        <View style={styles.newWorkoutsSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>New Workouts</Text>
            <TouchableOpacity activeOpacity={0.7}>
              <Text style={styles.seeAllText}>Hiển thị tất cả</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.workoutList}>
            {/* Workout Item 1 -> Navigates to Detail page */}
            <TouchableOpacity
              style={styles.workoutItem}
              activeOpacity={0.8}
              onPress={() => router.push('/detail')}
            >
              <View style={styles.workoutImageContainer}>
                <Image
                  style={styles.workoutImage}
                  source={{
                    uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD6euZRiQuCk8AcX8MYEeNLtYgaDwiASAOt3C1EKb5nkAU7eZksA5OjxKBczZfhAHbyrtvbeAQ1xSz9XxAafwKuu0vsRuseAnCHkJ4fzvFUydq9FGHDAfTPaoPsFB0v0BGsYy5Rs7vFPeWsnCr6tmN4WfySs2v1FDSbmNJIvhjvvikEUnKXobiZLWZQUT-ddMnZm4GwWKrLsojZy3V-JX7uVRRvx2PxYNEAqI18-1B-2uZOsWxHPp7XcDysBnBNMwNlJdY',
                  }}
                />
              </View>
              <View style={styles.workoutTextContainer}>
                <Text style={styles.workoutTitle}>Rèn Luyện Thể Lực Cùng Gregg</Text>
                <Text style={styles.workoutMetadata}>10phút • Nhịp điệu sôi động • Tập 152</Text>
              </View>
            </TouchableOpacity>

            {/* Divider */}
            <View style={styles.divider} />

            {/* Workout Item 2 */}
            <TouchableOpacity style={styles.workoutItem} activeOpacity={0.8}>
              <View style={styles.workoutImageContainer}>
                <Image
                  style={styles.workoutImage}
                  source={{
                    uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDud6s3lNDcRadBPBWtWHkw_EVwrjsclRLDETR3DaxwKpUmNGPq1XX-XTXyJafEr1pQuDrZMJLc2Enjp-8cEiwHkskFG3gXlqL1IlWqlI9njkcASpdhqKaxH_P2Jn_P4Ap9bKyR3Nzj0WAsSAaEFKwf0T-2PxiMftuBpnH3tAsn_tVmsJ_hEs41LKNo5oaRgtlTwBwPXhYfMCt3bOklybBzaH8ckP7OhE3iIG3gCOzqpsSJw8qOr5Io80sWEi4BiXpcZIc',
                  }}
                />
              </View>
              <View style={styles.workoutTextContainer}>
                <Text style={styles.workoutTitle}>Tập Cơ Lõi Cùng Jenn</Text>
                <Text style={styles.workoutMetadata}>10phút • Hip-hop/R&B • Tập 54</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
        {/* END: NewWorkouts */}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  scrollView: {
    flex: 1,
  },
  heroContainer: {
    position: 'relative',
    height: 580,
    width: '100%',
  },
  gridContainer: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 8,
    opacity: 0.5,
  },
  gridColumn: {
    flex: 1,
    gap: 8,
  },
  gridImageSmallContainer: {
    height: 140,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#1c1c1e',
  },
  gridImageLargeContainer: {
    height: 220,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#1c1c1e',
  },
  gridImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 12,
  },
  appleLogo: {
    marginTop: -2,
  },
  logoText: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  heroTitle: {
    color: '#ffffff',
    fontSize: 36,
    fontWeight: '800',
    textAlign: 'center',
    lineHeight: 42,
    letterSpacing: -0.5,
    marginBottom: 16,
  },
  heroDescription: {
    color: '#d1d1d6',
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 22,
    maxWidth: 320,
    marginBottom: 28,
  },
  ctaButton: {
    width: '100%',
    maxWidth: 300,
    backgroundColor: '#A4FF00',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaButtonText: {
    color: '#000000',
    fontSize: 18,
    fontWeight: '700',
  },
  pricingText: {
    color: '#8e8e93',
    fontSize: 13,
    marginTop: 12,
    textAlign: 'center',
  },
  annualLinkText: {
    color: '#A4FF00',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 12,
    textAlign: 'center',
  },
  categoriesSection: {
    marginTop: 20,
  },
  categoriesScrollContainer: {
    paddingHorizontal: 16,
    gap: 12,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(28, 28, 30, 0.8)',
    borderWidth: 1,
    borderColor: '#2c2c2e',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
  },
  categoryButtonText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  newWorkoutsSection: {
    marginTop: 32,
    paddingHorizontal: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 16,
  },
  sectionTitle: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: '700',
  },
  seeAllText: {
    color: '#A4FF00',
    fontSize: 16,
    fontWeight: '500',
  },
  workoutList: {
    gap: 12,
  },
  workoutItem: {
    flexDirection: 'row',
    gap: 16,
    alignItems: 'center',
  },
  workoutImageContainer: {
    width: '45%',
    aspectRatio: 16 / 9,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#1c1c1e',
  },
  workoutImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  workoutTextContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  workoutTitle: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 20,
  },
  workoutMetadata: {
    color: '#8e8e93',
    fontSize: 13,
    marginTop: 4,
  },
  divider: {
    height: 1,
    backgroundColor: '#1c1c1e',
    marginLeft: '45%',
    marginVertical: 4,
  },
});