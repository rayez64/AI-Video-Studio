// AI Video Studio - Application Engine

const AIStudio = {
  version: "1.0.0",

  project: {
    title: "My Video Project",
    clips: [],
    audio: [],
    scenes: []
  },

  addVideo(file) {
    if (!file || !file.type.startsWith("video/")) {
      throw new Error("Please select a valid video.");
    }

    const clip = {
      id: crypto.randomUUID(),
      name: file.name,
      file: file,
      url: URL.createObjectURL(file),
      duration: 0
    };

    this.project.clips.push(clip);

    return clip;
  },

  removeVideo(id) {
    const index = this.project.clips.findIndex(
      clip => clip.id === id
    );

    if (index !== -1) {
      URL.revokeObjectURL(this.project.clips[index].url);
      this.project.clips.splice(index, 1);
    }
  },

  getProject() {
    return {
      title: this.project.title,
      clips: this.project.clips.map(clip => ({
        id: clip.id,
        name: clip.name,
        duration: clip.duration
      })),
      scenes: this.project.scenes
    };
  }
};

window.AIStudio = AIStudio;
