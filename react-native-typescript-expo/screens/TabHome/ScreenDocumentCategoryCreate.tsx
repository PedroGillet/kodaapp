import { useRef, useState } from "react";
import ZButton from "../../components/buttons/ZButton";
import ZInput from "../../components/inputs/ZInput";
import DocumentsThatNeedToBeCheckedForCategory from "../../components/lists/DocumentsThatNeedToBeCheckedForCategory";
import FooterSubmitButtons from "../../components/screens/footers/FooterSubmitButtons";
import ScreenHeaderTitleBack from "../../components/screens/headers/ScreenHeaderTitleBack";
import ScreenContainer from "../../components/screens/ScreenContainer";
import CategoriesSliderEmojiChecker from "../../components/sliders/CategoriesSliderEmojiChecker";
import { useGlobalContext } from "../../context/GlobalContext";
import { express_post_documents } from "../../hooks/express";
import NotificationAfterAction from "../../components/balloons/NotificationAfterAction";
import { ENotificationType, INotification } from "../../interface/Notifications";

export default function ScreenDocumentCategoryCreate() {

  const {
    getLoggedUser,
    setGlobalStateChanged
  } = useGlobalContext();

  const [loading, set_loading] = useState<boolean>(false);

  const ___CreateTheCategory__ = async () => {

    set_loading(true);

    try {
      const result = await express_post_documents("CreateDocumentCategory", {
        userId: getLoggedUser().uid,
        // categoryName:,
        category: JSON.stringify({
          icon: CategoryIconRef.current,
          label: CategoryNameRef.current,
          // type: "", no need for type we will use the id of the category
        }),
        documentsIdsChecked: JSON.stringify(CategoryDocumentsCheckedFor.current),
      }, getLoggedUser());

      console.log("result after creating new category:", result);

      console.log("result after creating category: ", result);
      set_showNotificationSuccess(true);
      setGlobalStateChanged()
    }
    catch (error) {
      console.log("Error creating category:", error);
    }


    set_loading(false);

  }


  const CategoryNameRef = useRef<string>("");
  const CategoryIconRef = useRef<string>("");
  const CategoryDocumentsCheckedFor = useRef<string[]>([]);

  const [showNotificationSuccess, set_showNotificationSuccess] = useState<boolean>(false);

  return <ScreenContainer
    header={
      <ScreenHeaderTitleBack
        title="Create a Category"
      />
    }
    footer={
      <FooterSubmitButtons notifications={

        <>

          <NotificationAfterAction
            position="above-element"
            // label="Link Copied to clipboard" 
            // show={true} 
            // showF={(v:boolean)=>{}}
            show={showNotificationSuccess}
            set_show={set_showNotificationSuccess}
            notification={{
              message: `Document Category "${CategoryNameRef.current}" is created.`,
              type: ENotificationType.Success
            } as INotification} />

        </>


      }>
        <ZButton
          color="dark"
          title="Create The Category"
          onPress={() => {
            ___CreateTheCategory__()
          }}
          loading={loading}
        />
      </FooterSubmitButtons>
    }
  >

    <ZInput
      placeholder="New Category Name"
      label="Category Name"
      valueOutSet={(v: string) => {
        CategoryNameRef.current = v;
      }}
    />

    <CategoriesSliderEmojiChecker onCheckedIcon={(iconString: string) => {
      CategoryIconRef.current = iconString;
    }} />

    <DocumentsThatNeedToBeCheckedForCategory
      onCheckUncheck={(checked: boolean, fileId: string) => {
        const FieldsIds: string[] = CategoryDocumentsCheckedFor.current as string[];
        if (checked) {
          FieldsIds.push(fileId);
        }
        else {
          FieldsIds.splice(FieldsIds.indexOf(fileId), 1);
        }
        CategoryDocumentsCheckedFor.current = FieldsIds;


        console.log("CategoryDocumentsCheckedFor.current:", CategoryDocumentsCheckedFor.current);

      }}
    />

  </ScreenContainer>
}