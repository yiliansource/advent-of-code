## \--- Day 4: Perilous Pier ---

The ever-growing train slowly rolls to a stop near an array of shipping containers at the top secret North Pole [port](https://en.wikipedia.org/wiki/Container%5Fport). Although these containers surely hold many useful things, the Elves are specifically looking for a shipment of _parabolas_.

The shipping containers are normally well-organized, but things have fallen into mild disarray due to the recent weather. Even the barcodes on the shipping containers have been too damaged to read clearly!

You'll need to repair the shipping container barcodes before you can track down the parabolas. You go to make a list of all of the existing barcodes, but one of the Elves seems to have anticipated this situation and has already put together the list (your puzzle input) for you.

Each line of text in the list represents a single _barcode_. Barcodes consist of an ordered list of any of six colors: _red_ (`r`), _orange_ (`o`), _yellow_ (`y`), _green_ (`g`), _blue_ (`b`), and _violet_ (`v`).

However, none of the barcodes are in good condition, and parts of the barcodes can't be read at all; whenever a color can't be determined, a question mark (`?`) is given instead.

For example:

```
rgbrgbrgbr
?rv
o??v???y
??bg?v??
??b?????
???

```

Because of the damage, all of the barcodes need to be reprinted. There is a barcode printer available, but it costs money to use due to a licensing agreement nobody can quite remember.

Strangely, the barcode printer charges money _per instruction_ and _not_ based on the length of the barcode being printed. Each instruction consists of a single color, and once you push "print", it will _repeat that list of instructions_ until it has produced a barcode of the desired length. (Once a barcode is printed, the printer's memory is cleared automatically, so you can't reuse instructions between barcodes.)

So, to produce the barcode `rgbrgbrgbr`, you _could_ provide the printer with the instructions `rgbrgbrgbr`, but that would be more expensive than necessary. Instead, you'll need to give it the _shortest sequence of instructions_ possible. If you provide the printer with merely `rgb`, then it will repeat that sequence until the correct length is reached, producing exactly the desired output of `rgbrgbrgbr` (the final `gb` or any future `rgb`s are cut off automatically). So, the fewest instructions you could give the barcode printer to produce `rgbrgbrgbr` is `_3_`.

The next barcode, `?rv`, contains an _illegible color_. These colors probably weren't important anyway, so you can have the barcode printer produce _any color you like_ in those positions. So, while instructions like `orv` would cause the barcode to produce output matching the two known colors in the correct positions, you can be more efficient; the instructions `vr` would cost only `_2_` and produce the barcode `vrv` (cutting off the next `rvrvrvr...`), matching all of the known colors in the barcode you're trying to replace.

The barcode `o??v???y` requires a minimum of _five_ instructions to reproduce, such as `ovyvo`. These instructions would cause the barcode printer to produce `ovyvoovy`.

The barcode `??bg?v??` requires a minimum of _four_ instructions; one way to do this is with `bvbg`, producing `bvbgbvbg`.

The barcode `??b?????` requires a minimum of _one_ instruction, `b`, which produces `bbbbbbbb`.

The fully-illegible barcode `???` can be replaced by sending the printer _any_ instructions, so the minimum number of required instructions is _one_ (like, for example, `r`, which would produce `rrr`).

So, in this example, the total number of instructions required to produce every barcode is `_16_` (3 + 2 + 5 + 4 + 1 + 1).

Figure out the fewest number of instructions required to reprint each barcode in the list. _What is the total number of required instructions?_

---

## \--- Part Two ---

You give the Elves the barcode printer instructions, but there seems to have been a miscommunication. That document they gave you wasn't a list of barcodes - it was _one barcode_. They aren't sure how all the random newlines got in there.

Start by removing all of the newlines in your document; this will leave you with the actual, very long barcode that needs reprinting. For example, suppose you were originally given this document:

```
rro??
?g
?g???
??r?????
??g?
??
yy?v?o
???v
b?g??
?y??v?or
????r?o
??
?????
?r??v?r

```

Removing the extra whitespace leaves you with this long barcode:

```
rro???g?g?????r???????g???yy?v?o???vb?g???y??v?or????r?o????????r??v?r
```

You still need to find the shortest sequence of instructions which causes the printer to eventually produce the barcode. In this example, this requires a minimum of `_16_` instructions, such as `rrovbrgogryybvro`.

_What is the fewest number of instructions required to reprint the single giant barcode?_