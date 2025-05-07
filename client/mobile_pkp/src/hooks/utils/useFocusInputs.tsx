import {useCallback, useRef} from 'react';
import {TextInput} from 'react-native';

type UseFocusInputs = {
  inputs: string[];
};

const useFocusInputs = ({inputs}: UseFocusInputs) => {
  const inputRefs = useRef<(TextInput | null)[]>(inputs.map(val => null));

  const inputExists = (name: string) => {
    return inputs.find(v => name === v) !== undefined;
  };

  const getIndex = (name: string) => {
    return inputs.findIndex(v => v === name);
  };

  const getInputRef = (name: string) => {
    return inputRefs.current[getIndex(name)];
  };

  const setInputRef = useCallback(
    (name: string) =>
      useCallback((ref: TextInput) => {
        if (!inputExists(name)) return;

        const index = getIndex(name);
        inputRefs.current[index] = ref;
      }, []),
    [],
  );

  const focus = (name: string) => {
    if (!inputExists(name)) return;

    const ref = getInputRef(name);
    if (!ref) return;

    ref.focus();
  };

  const blurAll = () => {
    for (let ref of inputRefs.current) {
      if (ref) ref.blur();
    }
  };

  const onNext = useCallback(
    (name: string, closeKeyboard: boolean = false) =>
      () => {
        if (closeKeyboard) dismissKeyboard();

        focus(name);
      },
    [inputs],
  );

  return {
    setInputRef,
    focus,
    blurAll,
    onNext,
  };
};

export default useFocusInputs;
function dismissKeyboard() {
  throw new Error('Function not implemented.');
}
