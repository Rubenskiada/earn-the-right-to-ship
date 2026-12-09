Summary
On 14 March 2025, 37 control units in the field began resetting at random after a production change swapped bulk capacitor C12 on the PSU-3 power board from 100 µF to 220 µF. The change was approved in one day without a review of the start-up behaviour. Units were affected for 9 days before a rollback.

What changed
C12 was increased to 220 µF to reduce ripple on the 12 V rail. The datasheet ripple targets were met, and bench tests at room temperature passed.

What went wrong
- The larger capacitor doubled the inrush current at power-on, to about 18 A.
- The upstream 5 A polyfuse F1 tripped briefly on cold starts below 5 °C, causing brownout resets.
- The bench test never covered cold starts or a weak supply. Every failing unit was installed outdoors.

Root cause
Nobody checked the inrush current against fuse F1's rating. The change request listed only the ripple improvement.

Fix
- Added a soft-start NTC thermistor (5 Ω) in series with C12.
- Rolled back to 100 µF on unshipped boards until the NTC was fitted.

Lessons
1. Any change to bulk capacitance needs an inrush calculation checked against the input fuse rating.
2. Test at the cold end of the temperature range (−10 °C) and at minimum supply voltage.
3. A change request must state its side effects, not only its benefits.
