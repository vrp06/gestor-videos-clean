import { View, StyleSheet } from 'react-native';
import YoutubePlayer from 'react-native-youtube-iframe';
import { useState } from 'react';

import { getYoutubeVideoId } from '../services/videoService';

export default function VideoPlayerScreen({ route }) {

  const { video } = route.params;
  const [playing, setPlaying] = useState(true);

  const videoId = getYoutubeVideoId(video.url);

  return (
    <View style={styles.container}>

      <YoutubePlayer
        height={300}
        play={playing}
        videoId={videoId}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'black'
  }
});