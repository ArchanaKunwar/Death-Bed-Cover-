# death bed (coffee for your head) - Strudel Cover
So yeah I made a live coding cover of "death bed" by Powfu in Strudel. 

** [Click here to play the track on Strudel](https://strudel.cc/#c2V0Y3BtKDE1KQoKY29uc3QgbWVsb2R5ID0gY2F0KAogIG5vdGUoImU0QDEgZzRAMC41IGc0QDAuMjUgZTRAMC43NSBlNEAwLjI1IGc0QDAuMjUgYTRAMC4yNSBlNEAwLjc1IiksCiAgbm90ZSgiZTRAMSBnNEAwLjUgZzRAMC4yNSBkNEAxIGM0QDAuMjUgZzRAMC4yNSBlNEAwLjI1IGQ0QDAuMjUgZDRAMC4yNSIpLAogIG5vdGUoImQ0QDAuMjUgYzRAMC43NSBjNEAwLjI1IGQ0QDAuNSBlNEAxIGM0QDAuMjUgZzRAMC4yNSBlNEAwLjI1IGQ0QDAuMjUgZDRAMC4yNSIpLAogIG5vdGUoImU0QDEgZDRAMC41IGM0QDIuNSIpCikKCmNvbnN0IEMgPSBub3RlKCJbYzMsZTMsZzNdQDQiKQpjb25zdCBGID0gbm90ZSgiW2YzLGEzLGM0XUA0IikKY29uc3QgRCA9IG5vdGUoIltkMyxmIzMsYTNdQDQiKQpjb25zdCBHID0gbm90ZSgiW2czLGIzLGQ0XUA0IikKCmNvbnN0IGNob3JkcyA9IGNhdCgKICBDLCBDLCBGLCBGLAogIEMsIEMsIEQsIEcsCiAgQywgQywgRCwgRywKICBDLCBDLCBGLCBGLAogIEMsIEMsIEYsIEYsCiAgQywgQywgRCwgRywKICBDLCBDLCBGLCBGLAogIEMsIEQsIEcsIEMKKQoKY29uc3QgYmFzcyA9IGNhdCgKICBub3RlKCJjMkA0IiksIG5vdGUoImMyQDQiKSwKICBub3RlKCJmMkA0IiksIG5vdGUoImYyQDQiKSwKICBub3RlKCJjMkA0IiksIG5vdGUoImMyQDQiKSwKICBub3RlKCJkMkA0IiksIG5vdGUoImcyQDQiKSwKICBub3RlKCJjMkA0IiksIG5vdGUoImMyQDQiKSwKICBub3RlKCJkMkA0IiksIG5vdGUoImcyQDQiKSwKICBub3RlKCJjMkA0IiksIG5vdGUoImMyQDQiKSwKICBub3RlKCJmMkA0IiksIG5vdGUoImYyQDQiKSwKICBub3RlKCJjMkA0IiksIG5vdGUoImMyQDQiKSwKICBub3RlKCJmMkA0IiksIG5vdGUoImYyQDQiKSwKICBub3RlKCJjMkA0IiksIG5vdGUoImMyQDQiKSwKICBub3RlKCJkMkA0IiksIG5vdGUoImcyQDQiKSwKICBub3RlKCJjMkA0IiksIG5vdGUoImMyQDQiKSwKICBub3RlKCJmMkA0IiksIG5vdGUoImYyQDQiKSwKICBub3RlKCJjMkA0IiksIG5vdGUoImQyQDQiKSwKICBub3RlKCJnMkA0IiksIG5vdGUoImMyQDQiKQopCgpzdGFjaygKICBtZWxvZHkuY29sb3IoImN5YW4iKSwKICBjaG9yZHMuY29sb3IoInllbGxvdyIpLAogIGJhc3MuY29sb3IoIm1hZ2VudGEiKQopCi5zb3VuZCgicGlhbm8iKQoucGlhbm9yb2xsKCk%3D)**
*(just click that and hit Ctrl+Enter or Cmd+Enter and it'll play)*

** [Or download/listen to the audio file here](https://cdn.hackclub.com/01a25668-13c9-7ae9-bdcc-ba6401f34ee3/death-bed_audio.mp4)**

## What is this?
I basically took the 32-bar chord progression and vocal melody from the original track and recreated it using Strudel. The trickiest part was getting the syncopation right, so I used precise timing weights (@) so Strudel plays the exact rhythm of the song. The chords and bass just repeat in a steady loop to give it that laid-back lo-fi vibe.

Here's what the code looks like when its running:
![Project Screenshot](Cover.png)

I also used some sheet music to figure out the notes:
![Notes](Notes.png)

## Instruments Used
Its built with three layered patterns. The melody plays the main vocal line, the chords are stacked triads for the harmony, and the bass anchors it down.

## How to run it
You literally don't need to install anything. It runs right in the browser. 
1. Click the big Strudel link at the top.
2. Hit **Ctrl+Enter** (or **Cmd+Enter** on Mac) to play.
3. If you want to do it manually, just open [strudel.cc](https://strudel.cc/), paste the code from main.js in this repo, and hit play.

## Help / Troubleshooting
* **No sound?** Make sure you actually pressed Ctrl+Enter. Also, click somewhere on the page first, cuz some browsers block audio until you interact with them smh. Check ur tab isn't muted too.
* **Code won't run?** Make sure you copied the *whole* code. Just hit refresh on the Strudel page and paste it again.
* **Want to mess with it?** Change setcpm(15) to adjust tempo. Try setcpm(10) for super slow or setcpm(20) for faster. You can also swap .sound("piano") for other instruments if u want. Docs are here: [https://strudel.cc/learn/](https://strudel.cc/learn/)

## License
MIT License. Do whatever you want with it.
