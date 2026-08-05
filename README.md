# React Navigation JS stack inert-state reproduction

Minimal reproduction for an `@react-navigation/stack` issue where a visible
screen remains non-interactive because its `CardA11yWrapper` stays inert.

## Reproduction

1. Press **Test Home** and confirm the counter increments.
2. Press **Push Details**.
3. Press **Open Modal**.
4. Press **Remove under modal**.
5. Press **Close modal**.
6. Press **Test Home** again.

Home is visible and focused, but its button no longer responds.

The example uses the documented `transparentModal` presentation because it is
the minimal public-API path that makes `scene.progress.next` disappear without
emitting zero. Native stack is unaffected because `CardA11yWrapper` belongs to
the JavaScript stack implementation.

## Expected behavior

When `scene.progress.next` becomes absent, the previously covered card should
no longer be inert and should accept touches.

## Environment

- Expo SDK 57
- React Native 0.86.2
- `@react-navigation/native` 7.3.14
- `@react-navigation/stack` 7.10.18
- iOS and Android

## Proposed fix

```tsx
React.useEffect(() => {
  if (scene.progress.next == null) {
    wrapperRef.current?.setInert(false);
  }

  const listener = scene.progress.next?.addListener?.(({ value }) => {
    wrapperRef.current?.setInert(value > EPSILON);
  });

  return () => {
    if (listener) {
      scene.progress.next?.removeListener?.(listener);
    }
  };
}, [scene.progress.next]);
```
