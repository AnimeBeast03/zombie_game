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
            
            // Enable Canvas Visibility
            this.container.style.display = "block";
            
            // try Fullscreen mode
            this.container.requestFullscreen().then(()=>{
                screen.orientation.lock("landscape").catch(()=>{
                    console.warn("Orientation Lock Failed");
                }).finally(()=>{
                    this.resize();
                });
            }).catch(()=>{
                console.warn("Fullscreen Request Failed");
                this.resize();
            });
            
        } else if (string === "stop") {
            
            // Disable Fullscreen Orientation
            if (document.fullscreenElement) {
                document.exitFullscreen().catch(() => {});
            }

            // Disable Canvas Visibility
            this.container.style.display = "none";
        }
    },

    
    // resize canvas
    resize() {
        // get width and height
        const width = window.screen.width;
        const height = window.screen.height;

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
        
        // calculate scale
        this.scaleX = this.self.width  / 1000;
        this.scaleY = this.self.height / 450;

        // disable image smoothing
        this.ctx.imageSmoothingEnabled = false;
    }

    
}



// event listeners to check window size
window.addEventListener("resize", () => {
    canvas.resize();
});
window.addEventListener("orientationchange", () => {
    canvas.resize();
});
// check for fullscreen exit
document.addEventListener("fullscreenchange", () => {
    if (!document.fullscreenElement) {
        canvas.container.style.display = "none";
        return;
    }
    canvas.resize();
});