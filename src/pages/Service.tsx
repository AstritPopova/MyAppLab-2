import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';

const Service: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Service</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Service Page</IonTitle>
          </IonToolbar>
        </IonHeader>
        <p>This is the Service page content.</p>
      </IonContent>
    </IonPage>
  );
};

export default Service;

