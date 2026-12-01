
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  ActivityIndicator,
  StyleSheet,
  ScrollView
} from 'react-native';

export default function DogDisplay() {
  const [dog, setDog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDog();
  }, []);

  const fetchDog = async () => {
    try {
      const response = await fetch(
        'https://api.thedogapi.com/v1/images/search?has_breeds=1',
        {
          headers: {
            'x-api-key': 'PASTE_YOUR_API_KEY_HERE'
          }
        }
      );

      if (!response.ok) {
        throw new Error('Unable to retrieve dog information.');
      }

      const data = await response.json();

      if (!data.length) {
        throw new Error('No dog information found.');
      }

      setDog(data[0]);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#5B7C99" />
        <Text style={styles.loadingText}>
          Fetching dog information...
        </Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
      </View>
    );
  }

  const breed = dog.breeds?.[0];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Dog Gallery</Text>
      <Text style={styles.subtitle}>
        Discover a random dog from The Dog API
      </Text>

      <View style={styles.card}>
        <Image
          source={{ uri: dog.url }}
          style={styles.image}
          resizeMode="cover"
        />

        <View style={styles.details}>
          <Text style={styles.breedName}>
            {breed?.name || 'Unknown Breed'}
          </Text>

          <Text style={styles.info}>
            Life Span: {breed?.life_span || 'Not available'}
          </Text>

          <Text style={styles.info}>
            Origin: {breed?.origin || 'Not available'}
          </Text>

          <Text style={styles.label}>Temperament</Text>
          <Text style={styles.info}>
            {breed?.temperament || 'Not available'}
          </Text>
        </View>
      </View>

      <Text style={styles.footer}>
        Data provided by The Dog API
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#F4F6F8',
    padding: 20,
    paddingTop: 55
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F4F6F8',
    padding: 21
  },
  heading: {
    fontSize: 29,
    fontWeight: 'bold',
    color: '#263746'
  },
  subtitle: {
    fontSize: 14,
    color: '#778899',
    marginTop: 5,
    marginBottom: 25
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    overflow: 'hidden',
    elevation: 3
  },
  image: {
    width: '100%',
    height: 260,
    backgroundColor: '#E8EDF1'
  },
  details: {
    padding: 18
  },
  breedName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#263746',
    marginBottom: 16
  },
  label: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#263746',
    marginTop: 15,
    marginBottom: 5
  },
  info: {
    fontSize: 14,
    color: '#667788',
    lineHeight: 22
  },
  loadingText: {
    marginTop: 12,
    color: '#667788',
    fontSize: 15
  },
  error: {
    color: '#D9534F',
    fontSize: 16,
    textAlign: 'center'
  },
  footer: {
    textAlign: 'center',
    color: '#99A3AD',
    fontSize: 12,
    marginTop: 25,
    marginBottom: 20
  }
});
