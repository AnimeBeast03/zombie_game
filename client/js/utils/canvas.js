// get refference of on screen elements
const container = document.getElementById("canvas_container");
const self = document.getElementById("game_canvas");
const ctx = self.getContext("2d");



export const canvas = {

    
    // canvas related variables
    container,
    self,
    ctx,

    
    // Canvas Initiation Function
    initialize(string) {
        if (string === "start") {

            // screen dimentions
            const width = window.screen.width; //1000
            const height = window.screen.height; //450
            
            // Enable Canvas Visibility
            this.container.style.display = "block";
            
            // try Fullscreen mode
            this.container.requestFullscreen().
                then(()=>{screen.orientation.lock("landscape");}).
                catch(()=>{console.warn("Fullscreen Not Supported");});
            
            // Resize Canvas
            if (height > width) {
                // invert dimentions for portrait devices
                this.self.height = width;
                this.self.width = height;
            } else {
                // normal resizing
                this.self.height = height;
                this.self.width = width;
            }

            // get canvas scale
            this.scaleX = this.self.width/1000;
            this.scaleY = this.self.height/450;

            // disable image smoothing
            this.ctx.imageSmoothingEnabled = false;

        } else if (string === "stop") {
            
            // Disable Fullscreen Orientation
            document.exitFullscreen().catch(()=>{});

            // Disable Canvas Visibility
            this.container.style.display = "none";
        }
    }
}
    