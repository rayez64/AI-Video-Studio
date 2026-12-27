// AI Video Studio - Video Editing Engine

const VideoEditor = {

  clips: [],

  addClip(videoFile) {
    if (!videoFile || !videoFile.type.startsWith("video/")) {
      throw new Error("Invalid video file");
    }

    const clip = {
      id: crypto.randomUUID(),
      name: videoFile.name,
      file: videoFile,
      url: URL.createObjectURL(videoFile),
      start: 0,
      end: 0
    };

    this.clips.push(clip);

    return clip;
  },

  removeClip(id) {
    const index = this.clips.findIndex(
      clip => clip.id === id
    );

    if (index >= 0) {
      URL.revokeObjectURL(this.clips[index].url);
      this.clips.splice(index, 1);
    }
  },

  setTrim(id, start, end) {
    const clip = this.clips.find(
      item => item.id === id
    );

    if (!clip) {
      throw new Error("Clip not found");
    }

    if (start < 0 || end <= start) {
      throw new Error("Invalid trim settings");
    }

    clip.start = start;
    clip.end = end;
  },

  getClips() {
    return this.clips;
  }

};

window.VideoEditor = VideoEditor;
