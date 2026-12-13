// import dependencies
import {canvas} from "./../utils/canvas.js";
import {touch} from "./touch.js";

    

// Joystick Related Stuff
export const joystick = {

    
    // joystick changable variables
    x: 150,
    y: 300,
    baseScale: 100,
    baseRange: 100,

    
    //joystick stats
    touchId: null,
    isOn: false,
    baseX: 0,
    baseY: 0,
    knobX: 0,
    knobY: 0,
    angle: 0,
    scale: 0,
    distance: 0,
    maxDistance: 0,
    

    
    // update joystick function
    update() {

        // calculate joystick scale
        var canvasScale = Math.min(canvas.scaleX,canvas.scaleY);
        this.scale = this.baseScale * canvasScale;
        this.maxDistance = this.baseRange * canvasScale;
        
        // set the starting position of knob
        this.baseX = this.x * canvas.scaleX;
        this.baseY = this.y * canvas.scaleY;
        this.knobX = this.baseX;
        this.knobY = this.baseY;

        // detect touch inputs --- AI Debug
        // If joystick already has a controlling finger
        if (this.touchId !== null) {
            // Check whether that finger still exists
            if (touch.list[this.touchId]) {
                this.isOn = true;
            } else {
                // Finger released
                this.isOn = false;
                this.touchId = null;
                this.distance = 0;
            }
        } else {
            // Look for a new finger inside joystick radius
            for (let [i, t] of touch.list.entries()) {
                // skip if finger not detected
                if (!t) continue;
                // calculate distance
                let dx = t.x - this.baseX;
                let dy = t.y - this.baseY;
                let distance = Math.sqrt(dx * dx + dy * dy);
                // check if finger is in radius
                if (distance <= this.maxDistance) {
                    this.touchId = i;
                    this.isOn = true;
                    break;
                }
            }
        }
        
        // update knob position;
        if (this.isOn === true) {
            let t = touch.list[this.touchId];
            if (t) {
                
                // calculate joystic states
                let dx = t.x - this.baseX;
                let dy = t.y - this.baseY;
                this.distance = Math.sqrt(dx*dx+dy*dy);
                this.angle = Math.atan2(dy,dx);
                
                // update knob position based on distance
                if (this.distance > this.maxDistance) {
                    this.distance = this.maxDistance;
                    this.knobX = this.baseX + Math.cos(this.angle)*this.maxDistance;
                    this.knobY = this.baseY + Math.sin(this.angle)*this.maxDistance;
                } else {
                    this.knobX = t.x;
                    this.knobY = t.y;
                }
            }
        }
    },


    
    // draw joystick function
    draw() {
        
        // draw base
        canvas.ctx.beginPath();
        canvas.ctx.arc(
            this.baseX,
            this.baseY,
            this.scale,
            0,2* Math.PI
        );
        canvas.ctx.fillStyle = "rgba(255,255,255,0.189)";
        canvas.ctx.fill();
        
        // draw knob
        canvas.ctx.beginPath();
        canvas.ctx.arc(
            this.knobX,
            this.knobY,
            this.scale/2,
            0,2* Math.PI
        );
        canvas.ctx.fillStyle = "rgba(255,255,255,0.189)";
        canvas.ctx.fill();
    },


    
    // dev Mode 
    debug(x,y) {
        canvas.ctx.font = "15px Arial";
        canvas.ctx.fillStyle = "white";
        // status
        canvas.ctx.fillText("isOn : " + this.isOn,x,y);
        // touch 
        canvas.ctx.fillText("touchId : " + this.touchId,x,y+15);
        // knob stats
        let kx = this.knobX - this.baseX;
        let ky = this.knobY - this.baseY;
        canvas.ctx.fillText("KnobX : " + kx,x,y+30);
        canvas.ctx.fillText("knobY : " + ky,x,y+45);
        canvas.ctx.fillText("angle : " + this.angle,x,y+60);
        canvas.ctx.fillText("distance : " + joystick.distance,x,y+75);
    },
}