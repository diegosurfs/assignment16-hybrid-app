
import React, { useEffect, useState } from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonImg,
  IonText,
  IonSpinner,
  IonList,
  IonItem,
  IonLabel,
} from '@ionic/react';

import {
  Camera,
  CameraResultType,
  CameraSource,
} from '@capacitor/camera';

import './Tab1.css';

// WordPress REST API address.
const API_URL = 'https://assignment14-final.vercel.app/wp-json';

// Describes the information returned by the WordPress API.
interface CMSItem {
  id?: number;
  title?: string;
  content?: string;
  cuisine?: string;
  location?: string;
  average_price?: string;
  rating?: string;
  event_date?: string;
  event_location?: string;
  event_type?: string;
  event_price?: string;
  resource_type?: string;
  author?: string;
  resource_url?: string;
  description?: string;
  image?: string;
  image_url?: string;
  event_image?: string;
  resource_image?: string;
}

// Main Tab 1 component.
const Tab1: React.FC = () => {
  const [photo, setPhoto] = useState<string | null>(null);
  const [restaurants, setRestaurants] = useState<CMSItem[]>([]);
  const [events, setEvents] = useState<CMSItem[]>([]);
  const [resources, setResources] = useState<CMSItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Retrieves information from the WordPress REST API.
  useEffect(() => {
    const loadCMSData = async () => {
      try {
        setLoading(true);
        setError('');

        const [restaurantResponse, eventResponse, resourceResponse] =
          await Promise.all([
            fetch(`${API_URL}/final/v1/restaurants`),
            fetch(`${API_URL}/final/v1/events`),
            fetch(`${API_URL}/final/v1/resources`),
          ]);

        if (
          !restaurantResponse.ok ||
          !eventResponse.ok ||
          !resourceResponse.ok
        ) {
          throw new Error(
            'The WordPress API could not load the content. Check that the API address is correct.'
          );
        }

        const restaurantData = await restaurantResponse.json();
        const eventData = await eventResponse.json();
        const resourceData = await resourceResponse.json();

        setRestaurants(
          Array.isArray(restaurantData) ? restaurantData : []
        );

        setEvents(Array.isArray(eventData) ? eventData : []);

        setResources(
          Array.isArray(resourceData) ? resourceData : []
        );
      } catch (err) {
        console.error('CMS loading error:', err);

        setError(
          err instanceof Error
            ? err.message
            : 'Unable to load CMS information.'
        );
      } finally {
        setLoading(false);
      }
    };

    loadCMSData();
  }, []);

  // Opens the device camera and captures a picture.
  const takePicture = async () => {
    try {
      const image = await Camera.getPhoto({
        quality: 80,
        allowEditing: false,
        resultType: CameraResultType.Uri,
        source: CameraSource.Prompt,
      });

      if (image.webPath) {
        setPhoto(image.webPath);
      }
    } catch (err) {
      console.error('Camera error:', err);
    }
  };

  // Finds an image URL if the CMS item contains one.
  const getImage = (item: CMSItem): string | undefined => {
    return (
      item.image ||
      item.image_url ||
      item.event_image ||
      item.resource_image
    );
  };

  // Displays the restaurant information.
  const renderRestaurants = () => (
    <>
      <h2>Restaurants</h2>

      {restaurants.length === 0 ? (
        <IonText color="medium">
          <p>No restaurant entries were returned.</p>
        </IonText>
      ) : (
        restaurants.map((restaurant, index) => (
          <IonCard key={restaurant.id ?? index}>
            {getImage(restaurant) && (
              <IonImg src={getImage(restaurant)} />
            )}

            <IonCardHeader>
              <IonCardTitle>
                {restaurant.title || 'Restaurant'}
              </IonCardTitle>
            </IonCardHeader>

            <IonCardContent>
              <p>{restaurant.content}</p>
              <p>Cuisine: {restaurant.cuisine || 'Not provided'}</p>
              <p>Location: {restaurant.location || 'Not provided'}</p>
              <p>
                Average price:{' '}
                {restaurant.average_price || 'Not provided'}
              </p>
              <p>Rating: {restaurant.rating || 'Not provided'}</p>
            </IonCardContent>
          </IonCard>
        ))
      )}
    </>
  );

  // Displays the event information.
  const renderEvents = () => (
    <>
      <h2>Events</h2>

      {events.length === 0 ? (
        <IonText color="medium">
          <p>No event entries were returned.</p>
        </IonText>
      ) : (
        events.map((event, index) => (
          <IonCard key={event.id ?? index}>
            {getImage(event) && (
              <IonImg src={getImage(event)} />
            )}

            <IonCardHeader>
              <IonCardTitle>
                {event.title || 'Event'}
              </IonCardTitle>
            </IonCardHeader>

            <IonCardContent>
              <p>{event.content}</p>
              <p>Date: {event.event_date || 'Not provided'}</p>
              <p>
                Location: {event.event_location || 'Not provided'}
              </p>
              <p>Type: {event.event_type || 'Not provided'}</p>
              <p>Price: {event.event_price || 'Not provided'}</p>
            </IonCardContent>
          </IonCard>
        ))
      )}
    </>
  );

  // Displays the resource information.
  const renderResources = () => (
    <>
      <h2>Resources</h2>

      {resources.length === 0 ? (
        <IonText color="medium">
          <p>No resource entries were returned.</p>
        </IonText>
      ) : (
        resources.map((resource, index) => (
          <IonCard key={resource.id ?? index}>
            {getImage(resource) && (
              <IonImg src={getImage(resource)} />
            )}

            <IonCardHeader>
              <IonCardTitle>
                {resource.title || 'Resource'}
              </IonCardTitle>
            </IonCardHeader>

            <IonCardContent>
              <p>{resource.description || resource.content}</p>
              <p>Type: {resource.resource_type || 'Not provided'}</p>
              <p>Author: {resource.author || 'Not provided'}</p>

              {resource.resource_url && (
                <p>
                  <a
                    href={resource.resource_url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open Resource
                  </a>
                </p>
              )}
            </IonCardContent>
          </IonCard>
        ))
      )}
    </>
  );

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>My Hybrid Mobile App</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="ion-padding">
        <h1>Welcome!</h1>

        <p>
          Explore restaurant information, upcoming events, and
          helpful resources.
        </p>

        <IonCard>
          <IonCardHeader>
            <IonCardTitle>Camera</IonCardTitle>
          </IonCardHeader>

          <IonCardContent>
            <p>Take a picture using your device camera.</p>

            <IonButton expand="block" onClick={takePicture}>
              Take a Picture
            </IonButton>

            {photo && (
              <div>
                <h3>Your Captured Photo</h3>
                <IonImg src={photo} />
              </div>
            )}
          </IonCardContent>
        </IonCard>

        <IonCard>
          <IonCardHeader>
            <IonCardTitle>Live CMS Content</IonCardTitle>
          </IonCardHeader>

          <IonCardContent>
            {loading && (
              <div className="ion-text-center">
                <IonSpinner name="crescent" />
                <p>Loading content...</p>
              </div>
            )}

            {error && (
              <IonText color="danger">
                <p>{error}</p>
              </IonText>
            )}
          </IonCardContent>
        </IonCard>

        {!loading && (
          <>
            {renderRestaurants()}
            {renderEvents()}
            {renderResources()}
          </>
        )}
      </IonContent>
    </IonPage>
  );
};

export default Tab1;
