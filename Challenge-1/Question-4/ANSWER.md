# Question 4 – CSS Selectors

## Given HTML

```html
<div id="container">
    <div class="box"></div>

    <div class="box2"></div>
    <div>
        <div class="box"></div>
    </div>
</div>

<div class="box"></div>
```

The line numbers referred to below are:

```text
01 <div id="container">
02     <div class="box"></div>

04     <div class="box2"></div>
05     <div>
06         <div class="box"></div>
07     </div>
08 </div>

10 <div class="box"></div>
```

---

# 1. Selector: `.box`

### Selected Lines

```
2, 6, 10
```

### Why these lines are selected

The selector `.box` selects every element that has the class `box`.

* Line 2 contains `class="box"`.
* Line 6 contains `class="box"`.
* Line 10 contains `class="box"`.

### Why the other lines are not selected

* Line 4 has `class="box2"` instead of `box`.
* Lines 1, 5, 7 and 8 do not have a `class="box"` attribute.

---

# 2. Selector: `div .box`

### Selected Lines

```
2, 6
```

### Why these lines are selected

`div .box` is a descendant selector.

It selects any element having class `box` that is inside a `<div>` element.

* Line 2 is inside the `<div id="container">`.
* Line 6 is inside another `<div>` element.

### Why the other lines are not selected

* Line 10 is not inside another `<div>` element.
* Line 4 has class `box2`.
* Other lines do not have the `box` class.

---

# 3. Selector: `div.box`

### Selected Lines

```
2, 6, 10
```

### Why these lines are selected

`div.box` selects only `<div>` elements having the class `box`.

* Line 2 is a `<div>` with class `box`.
* Line 6 is a `<div>` with class `box`.
* Line 10 is a `<div>` with class `box`.

### Why the other lines are not selected

* Line 4 has class `box2`.
* Remaining lines do not have class `box`.

---

# 4. Selector: `[class]`

### Selected Lines

```
2, 4, 6, 10
```

### Why these lines are selected

The attribute selector `[class]` selects every element that contains a `class` attribute.

* Line 2 has a class.
* Line 4 has a class.
* Line 6 has a class.
* Line 10 has a class.

### Why the other lines are not selected

* Line 1 contains only an `id`.
* Lines 5, 7 and 8 do not have a class attribute.

---

# 5. Selector: `#container .box`

### Selected Lines

```
2, 6
```

### Why these lines are selected

This selector finds every element having class `box` that is inside the element with id `container`.

* Line 2 is inside `#container`.
* Line 6 is also inside `#container`.

### Why the other lines are not selected

* Line 10 is outside `#container`.
* Line 4 has class `box2`.

---

# 6. Selector: `#container > .box`

### Selected Lines

```
2
```

### Why these lines are selected

The `>` operator selects only direct children.

* Line 2 is a direct child of `#container`.

### Why the other lines are not selected

* Line 6 is not a direct child. It is inside another `<div>` element.
* Line 10 is outside `#container`.
* Line 4 has class `box2`.

---

# Final Summary

| Selector            | Selected Line Numbers |
| ------------------- | --------------------- |
| `.box`              | 2, 6, 10              |
| `div .box`          | 2, 6                  |
| `div.box`           | 2, 6, 10              |
| `[class]`           | 2, 4, 6, 10           |
| `#container .box`   | 2, 6                  |
| `#container > .box` | 2                     |

```
```
