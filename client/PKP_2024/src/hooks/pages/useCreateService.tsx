import {useEffect, useRef, useState} from 'react';
import {useForm} from 'react-hook-form';
import toString from '../../utils/toString';
import {useFormError} from '../utils/useFormError';
import {useLoading} from '../utils/useLoading';
import useSocket from '../utils/useSocket';
import useUploadFile from '../api/useUploadFile';
import {IUser} from '../../interfaces/user';
import {IService} from '../../interfaces/service';
import {useUserStore} from '../../stores/useUserStore';
import useErrorSnackBar from '../snackbar/useErrorSnackBar';
import useSuccessSnackBar from '../snackbar/useSuccessSnackBar';
import {useAssetStore} from '../../stores/useAssetStore';
import useFetch from '../utils/useFetch';
import useGetService from '../api/useGetService';
import {useModalState} from '../utils/useModalState';
import {ImageInputRefHandle} from '../../components/inputs/ImageInput';
import {paragraph} from 'txtgen';
import randomName from '@scaleway/random-name';
import NumberUtils from '../../utils/number';
import {AllServiceTypes} from '../../interfaces/serviceTypes';

type CreateServiceFormData = {
  title: string;
  desc: string;
};

type UseCreateService = {
  serviceId?: string;
  navigate: () => void;
};

export const useCreateService = ({serviceId, navigate}: UseCreateService) => {
  const {user, setUser} = useUserStore();

  const successMsg = useSuccessSnackBar();
  const isEditing = serviceId !== undefined;

  const imageInputRef = useRef<ImageInputRefHandle>(null);

  const {service, loading: getServiceLoading} = useGetService({
    serviceId,
    fireOnNavigate: true,
  });

  const {
    control,
    formState: {errors, submitCount},
    handleSubmit,
    clearErrors,
    setValue,
    getValues,
    watch,
  } = useForm<CreateServiceFormData>({
    values: {
      title: '',
      desc: '',
    },
  });
  const [categories, setCategories] = useState<string[]>([]);
  const {
    asset,
    cropAsset,
    setUploadedAsset,
    setUploadedAssetCrop,
    clearAll: clearAssets,
  } = useAssetStore();

  const {loading, startLoad, endLoad} = useLoading();
  const {clearError, error, setError} = useFormError({
    errors,
    submitCount,
    clearErrors,
  });
  useErrorSnackBar({error, clear: clearError});

  const {upload} = useUploadFile();
  const {post} = useFetch();

  const {
    isModalOpen: showEditWarningModal,
    openModal: openEditWarningModal,
    closeModal: closeEditWarningModal,
  } = useModalState();

  const {
    isModalOpen: showGoBackModal,
    openModal: openGoBackModal,
    closeModal: closeGoBackModal,
  } = useModalState();

  const {title, desc} = watch();
  const isUsingNewImage = asset != undefined;

  useEffect(() => {
    if (serviceId) initEditService();
  }, [toString(service)]);

  useEffect(() => {
    if (serviceId) return;
    createTestData();
  }, []);

  const createTestData = () => {
    setValue('title', randomName());
    setValue('desc', paragraph());

    const categories: string[] = [];
    while (
      categories.length <
      NumberUtils.randomNumber(AllServiceTypes.length - 4, 1)
    ) {
      const index = NumberUtils.randomNumber(AllServiceTypes.length - 1);
      if (!categories.includes(AllServiceTypes[index]))
        categories.push(AllServiceTypes[index]);
    }
    setCategories(categories);
  };

  const initEditService = () => {
    if (!service) return;

    setValue(`title`, service.title);
    setValue(`desc`, service.desc);
    setCategories(service.categories);

    setUploadedAsset(service.uri);
    setUploadedAssetCrop(service.uriCrop);
  };

  const formHasChanged = () => {
    if (!isEditing) {
      if (title.length !== 0) return true; // Title has changed
      if (desc.length !== 0) return true; // Desc has changed
      if (asset !== undefined) return true; // Image has changed
      if (categories.length !== 0) return true; // Categories has changed
      return false; // No input has changed
    }

    if (!service) return false; // Cannot tell if changes have been made

    if (title !== service.title) return true; // Does not match existing value, therefore has changed
    if (desc !== service.desc) return true; // Does not match existing value, therefore has changed
    if (asset !== undefined) return true; // Does not match existing value, therefore has changed
    if (cropAsset !== undefined) return true;
    if (toString(categories) !== toString(service.categories)) return true; // Does not match existing value, therefore has changed

    return false; // No input has not changed
  };

  const isValid = () => {
    if (!user) return setError(`Must be logged in to create service`);

    if (!isEditing && !isUsingNewImage)
      return setError(`Missing service image`); // Creating service and did not upload image

    return true;
  };

  const submitCreate = handleSubmit(async ({title, desc}) => {
    if (!isValid()) return;

    startLoad();

    const uri = await upload(asset!);
    let uriCrop = undefined;

    if (cropAsset) {
      uriCrop = await upload(cropAsset);
    }

    if (!uri) {
      setError(`Internal error uploading image`);
      endLoad();
      return;
    }

    const data = {
      userId: user.userId,
      uri,
      uriCrop,
      title,
      desc,
      categories,
    };

    const res = await post<{service: IService; user: IUser}>(
      `/service/create`,
      data,
    );

    endLoad();
    closeAllModals();

    if (res.err || !res.data)
      return setError(res.err ?? 'Internal service error');

    successMsg(`Service Posted`);
    setUser(res.data.user);
    clearAssets();
    navigate();
  });

  const submitEdit = handleSubmit(async ({title, desc}) => {
    if (!isValid()) return;
    if (!service || !serviceId) return;

    startLoad();

    const uri = isUsingNewImage ? await upload(asset!) : service.uri;
    let uriCrop = service.uriCrop;

    if (cropAsset) {
      uriCrop = await upload(cropAsset);
    }

    if (!uri) {
      setError(`Internal error uploading image`);
      endLoad();
      return;
    }

    const data = {
      serviceId,
      userId: user.userId,
      uri,
      uriCrop,
      title,
      desc,
      categories,
    };

    const res = await post<{service: IService}>(`/service/edit`, data);

    endLoad();
    closeAllModals();

    if (res.err || !res.data)
      return setError(res.err ?? 'Internal service error');

    successMsg(`Service Updated`);
    clearAssets();
    navigate();
  });

  const closeAllModals = () => {
    imageInputRef.current?.closeSheet();
    closeGoBackModal();
    closeEditWarningModal();
  };

  return {
    imageInputRef,

    control,
    categories,
    loading,
    isEditing,

    showEditWarningModal,
    openEditWarningModal,
    closeEditWarningModal,

    showGoBackModal,
    openGoBackModal,
    closeGoBackModal,

    setCategories,
    submitEdit,
    submitCreate,
    formHasChanged,
    closeAllModals,
    clearAssets,
  };
};
