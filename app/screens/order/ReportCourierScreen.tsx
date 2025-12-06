import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

const RateCourierScreen = () => {
  const router = useRouter();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const positiveTags = [
    'Vaqtida yetkazdi',
    'Muloyim',
    'Toza transport',
    'Professional',
    'Yukning g\'amxo\'ri'
  ];

  const negativeTags = [
    'Kech qoldi',
    'Qo\'pol',
    'Noto\'g\'ri manzil',
    'Transport iflos',
    'Aloqa yo\'q'
  ];

  const tags = rating >= 4 ? positiveTags : negativeTags;

  const handleRating = (value: number) => {
    setRating(value);
    setSelectedTags([]); // Clear tags when rating changes
  };

  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter(t => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const handleSubmit = () => {
    if (rating === 0) {
      Alert.alert('Xato', 'Iltimos, baho qo\'ying');
      return;
    }

    const reviewData = {
      rating,
      tags: selectedTags,
      comment
    };

    console.log('Baholash:', reviewData);

    Alert.alert(
      'Rahmat!',
      'Sizning fikringiz biz uchun muhim',
      [
        {
          text: 'OK',
          onPress: () => {
            // Home screen ga o'tish
            router.replace('/');
          }
        }
      ]
    );
  };

  const handleSkip = () => {
    Alert.alert(
      'O\'tkazib yuborish',
      'Baholashni o\'tkazib yubormoqchimisiz?',
      [
        {
          text: 'Yo\'q',
          style: 'cancel'
        },
        {
          text: 'Ha',
          onPress: () => router.replace('/')
        }
      ]
    );
  };

  const handleReport = () => {
    router.push('/screens/order/ReportCourierScreen');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <TouchableOpacity onPress={handleSkip}>
            <Text style={styles.skipButton}>O'tkazib yuborish</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <Text style={styles.emoji}>🎉</Text>
          <Text style={styles.title}>Buyurtma yakunlandi!</Text>
          <Text style={styles.subtitle}>
            Kuryer xizmatini baholang
          </Text>

          <View style={styles.courierInfo}>
            <Text style={styles.courierPhoto}>👤</Text>
            <View>
              <Text style={styles.courierName}>Alisher Tursunov</Text>
              <Text style={styles.courierVehicle}>Chevrolet Spark</Text>
            </View>
          </View>

          <View style={styles.ratingSection}>
            <Text style={styles.sectionTitle}>Baho</Text>
            <View style={styles.stars}>
              {[1, 2, 3, 4, 5].map((star) => (
                <TouchableOpacity
                  key={star}
                  onPress={() => handleRating(star)}
                  style={styles.starButton}
                >
                  <Text style={[
                    styles.star,
                    star <= rating && styles.starFilled
                  ]}>
                    {star <= rating ? '⭐' : '☆'}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            {rating > 0 && (
              <Text style={styles.ratingText}>
                {rating === 5 ? 'Ajoyib!' :
                 rating === 4 ? 'Yaxshi!' :
                 rating === 3 ? 'O\'rtacha' :
                 rating === 2 ? 'Yomon' : 'Juda yomon'}
              </Text>
            )}
          </View>

          {rating > 0 && (
            <View style={styles.tagsSection}>
              <Text style={styles.sectionTitle}>
                {rating >= 4 ? 'Nima yoqdi?' : 'Nima yoqmadi?'}
              </Text>
              <View style={styles.tagsContainer}>
                {tags.map((tag) => (
                  <TouchableOpacity
                    key={tag}
                    style={[
                      styles.tag,
                      selectedTags.includes(tag) && styles.tagSelected
                    ]}
                    onPress={() => toggleTag(tag)}
                  >
                    <Text style={[
                      styles.tagText,
                      selectedTags.includes(tag) && styles.tagTextSelected
                    ]}>
                      {tag}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          <View style={styles.commentSection}>
            <Text style={styles.sectionTitle}>Izoh (ixtiyoriy)</Text>
            <TextInput
              style={styles.commentInput}
              placeholder="Fikr-mulohazalaringizni yozing..."
              value={comment}
              onChangeText={setComment}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
          </View>

          <TouchableOpacity
            style={[
              styles.submitButton,
              rating === 0 && styles.submitButtonDisabled
            ]}
            onPress={handleSubmit}
            disabled={rating === 0}
          >
            <Text style={styles.submitButtonText}>Yuborish</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.reportButton}
            onPress={handleReport}
          >
            <Text style={styles.reportButtonText}>
              ⚠️ Muammo haqida xabar berish
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 8,
  },
  skipButton: {
    fontSize: 16,
    color: '#007AFF',
  },
  content: {
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  emoji: {
    fontSize: 64,
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 24,
    textAlign: 'center',
  },
  courierInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
    padding: 16,
    borderRadius: 12,
    marginBottom: 32,
    width: '100%',
  },
  courierPhoto: {
    fontSize: 48,
    marginRight: 16,
  },
  courierName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  courierVehicle: {
    fontSize: 14,
    color: '#666',
  },
  ratingSection: {
    alignItems: 'center',
    marginBottom: 24,
    width: '100%',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 16,
    alignSelf: 'flex-start',
  },
  stars: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  starButton: {
    padding: 4,
  },
  star: {
    fontSize: 48,
    color: '#e0e0e0',
  },
  starFilled: {
    color: '#FFD700',
  },
  ratingText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#007AFF',
    marginTop: 8,
  },
  tagsSection: {
    width: '100%',
    marginBottom: 24,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#f9f9f9',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  tagSelected: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  tagText: {
    fontSize: 14,
    color: '#666',
  },
  tagTextSelected: {
    color: '#fff',
    fontWeight: '600',
  },
  commentSection: {
    width: '100%',
    marginBottom: 24,
  },
  commentInput: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: '#1a1a1a',
    backgroundColor: '#f9f9f9',
    height: 100,
  },
  submitButton: {
    backgroundColor: '#007AFF',
    width: '100%',
    height: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  submitButtonDisabled: {
    backgroundColor: '#ccc',
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  reportButton: {
    paddingVertical: 12,
  },
  reportButtonText: {
    fontSize: 14,
    color: '#FF3B30',
  },
});

export default RateCourierScreen;