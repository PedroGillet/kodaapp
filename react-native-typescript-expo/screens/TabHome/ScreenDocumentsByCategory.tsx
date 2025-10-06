// import { Text } from "react-native";
import ScreenContainer from "../../components/screens/ScreenContainer";
import ZSearch from "../../components/inputs/ZSearch";
import ScreenHeaderTitleBack from "../../components/screens/headers/ScreenHeaderTitleBack";
import FilesGrid from "../../components/grids/FilesGrid";
import FooterWhiteShadow from "../../components/screens/footers/FooterWhiteShadow";
import { useRoute } from '@react-navigation/native';
// import { file_category_icon, FileCategoryTitle, ZCategoryType } from "../../components/sliders/CategoryThumbnail";
import { Text } from "react-native";
import { useEffect, useState } from "react";
import { file_category_icon, ICategory, IFile } from "../../interface/Files";

export default function ScreenDocumentsByCategory() {

  const route = useRoute();
  const {
    category
  } = route.params;


  const [files, set_files] = useState<IFile[]>([]);

  // const categoryFor: ICategory = category as ICategory;
  // const categoryFor:ZCategoryType = category as ZCategoryType;
  // const [categoryFor, set_categoryFor] = useState<ICategory | null>(null);
  if (category === undefined) return null;
  const categoryFor = category as ICategory;



  useEffect(() => {
    // console.log('rendering again')
  }, [])

  return <ScreenContainer
    header={
      <ScreenHeaderTitleBack
        title={categoryFor.label}
        iconSource={file_category_icon(categoryFor.icon)}
      />
    }
    footer={
      <FooterWhiteShadow />
    }
  >



    {/*<Text>{categoryFor}</Text>*/}

    <ZSearch
      doSearchDocuments={true}
      onSearchDocuments={(files: IFile[]) => {
        set_files(files);
      }}
      onSearchDocumentFiltersEqual={[
        {
          filter_name: "categories",
          value: categoryFor.objectID
        }
      ]}
    />



    <FilesGrid
      files={files}

    />

  </ScreenContainer>
}