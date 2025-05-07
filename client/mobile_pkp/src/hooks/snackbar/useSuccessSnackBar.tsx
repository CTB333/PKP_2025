import {useSnackBarStore} from '../../stores/useSnackBarStore';

const useSuccessSnackBar = () => {
  const success = useSnackBarStore(state => state.successMsg);
  return success;
};

export default useSuccessSnackBar;
