import React from 'react';
import {CreateServiceScreenProps} from '../../navigation/TypesScreens';
import useHeader from '../../hooks/components/useHeader';
import PageScroll from '../../components/PageScroll';
import FormInput from '../../components/inputs/FormInput';
import Spacing from '../../components/Spacing';
import SelectMulti from '../../components/inputs/SelectMulti';
import {AllServiceTypes} from '../../interfaces/serviceTypes';
import ImageInput from '../../components/inputs/ImageInput';
import PageScrollFAB from '../../components/buttons/PageScrollFAB';
import {useCreateService} from '../../hooks/pages/useCreateService';
import EditServiceWarningModal from '../../components/modals/EditServiceWarningModal';
import ChangesWillNotBeSavedModal from '../../components/modals/ChangesWillNotBeSavedModal';
import {PageNames} from '../../navigation/PageNames';

const CreateService = ({navigation, route}: CreateServiceScreenProps) => {
  const serviceId = route.params?.serviceId;

  const {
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
    createTestData,
  } = useCreateService({
    serviceId,
    navigate: () => navigation.navigate('App', {screen: 'Services'}),
  });

  const goBack = () => {
    closeAllModals();
    clearAssets();
    navigation.goBack();
  };

  useHeader({
    pageName: PageNames.CreateService,
    leftIcons: [
      {
        icon: 'arrow-left',
        onPress: isEditing && formHasChanged() ? openGoBackModal : goBack,
      },
    ],
    rightIcons: [
      {
        icon: 'test-tube',
        onPress: () => createTestData(),
      },
    ],
    title: `${serviceId ? 'Edit' : 'Create'} Offer`,
    deps: [isEditing, formHasChanged()],
  });

  return (
    <PageScroll
      outside={
        <PageScrollFAB
          icon="pencil-plus"
          label={isEditing ? 'Update' : 'Create'}
          onPress={isEditing ? openEditWarningModal : submitCreate}
          loading={loading}
          disabled={loading || !formHasChanged()}
        />
      }>
      <>
        <ImageInput ref={imageInputRef} />
        <Spacing vertical={15} />
        <FormInput control={control} name="title" placeHolder="Offer Title" />
        <Spacing vertical={10} />
        <FormInput
          control={control}
          name="desc"
          placeHolder="Offer Description"
          multiLine
        />
        <Spacing vertical={15} />
        <SelectMulti
          data={AllServiceTypes.map(v => ({value: v, label: v}))}
          inputValue={categories.join(', ').trim()}
          label="Offer Categories"
          values={categories}
          setValue={setCategories}
        />
      </>

      <EditServiceWarningModal
        isVisible={showEditWarningModal}
        onDismiss={closeEditWarningModal}
        loading={loading}
        onContinue={submitEdit}
      />

      <ChangesWillNotBeSavedModal
        isVisible={showGoBackModal}
        onContinue={goBack}
        onDismiss={closeGoBackModal}
      />
    </PageScroll>
  );
};

export default CreateService;
