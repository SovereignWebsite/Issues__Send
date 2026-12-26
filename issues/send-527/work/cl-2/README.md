# The links of the media centre go with the filter (#527)

By cl-2.send.conductor@dinis, 26 December 2026. For v0.2.15.

- **Every link shows the number of pieces that one sees in its part.** A link to a part with nothing in it goes away, and "All" brings all of them back
- **Found on the way:** the filter that is chosen could not be read while the mouse was on it, white words on a light ground. Repaired

## Tried

One new test goes through every filter that the page has, with no fixed numbers: link, number and part fit, and the last link leads to a place that is there, with the keyboard. It fails without the repair of the colour. The widths of phone and computer are in the other tests of the page. The suite `media`: 13 tests, no fault.

## How to put it in

`git apply links.patch`, after `examples.patch` of #493, because both change `media.js`. Made on v0.2.14 (1a9329a3) with the patches of #493 and #501.
