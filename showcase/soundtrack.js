// Autoplay can be denied independently of the user's enabled/muted preference.
export class Soundtrack {
  constructor(audio,onChange=()=>{}){
    this.audio=audio;this.onChange=onChange;this.started=false;this.enabled=true;this.mediaOpen=false;this.hidden=document.hidden;this.waitingForGesture=false;this.generation=0;
    audio.volume=.55;
    for(const event of ['play','pause','ended'])audio.addEventListener(event,()=>this.notify());
  }
  get shouldPlay(){return this.started&&this.enabled&&!this.mediaOpen&&!this.hidden;}
  get state(){return {enabled:this.enabled,playing:!this.audio.paused,blocked:this.mediaOpen||this.hidden,started:this.started,waitingForGesture:this.waitingForGesture};}
  notify(){this.onChange(this.state);}
  async update(){
    const generation=++this.generation;
    if(!this.shouldPlay){this.audio.pause();this.notify();return;}
    try{await this.audio.play();if(generation!==this.generation&&!this.shouldPlay)this.audio.pause();else if(generation===this.generation)this.waitingForGesture=false;}
    catch(error){if(generation===this.generation){this.waitingForGesture=error.name==='NotAllowedError';if(!this.waitingForGesture)this.enabled=false;}}
    this.notify();
  }
  start(withMusic=true){this.started=true;this.enabled=withMusic;return this.update();}
  toggle(){this.enabled=!this.enabled;return this.update();}
  setMediaOpen(value){this.mediaOpen=value;return this.update();}
  setHidden(value){this.hidden=value;return this.update();}
}
