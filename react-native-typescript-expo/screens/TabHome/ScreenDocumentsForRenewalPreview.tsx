// import { Text } from "react-native";
import ScreenContainer from "../../components/screens/ScreenContainer";
import ZSearch from "../../components/inputs/ZSearch";
import ScreenHeaderTitleBack from "../../components/screens/headers/ScreenHeaderTitleBack";
import FilesGrid from "../../components/grids/FilesGrid";
import FooterWhiteShadow from "../../components/screens/footers/FooterWhiteShadow";
import { useEffect, useState } from "react";
import { useRoute } from "@react-navigation/core";
import { IFile } from "../../interface/Files";
import { collection, getDoc, getDocs, limit, query } from "firebase/firestore";
import { firebase_db } from "../../firebaseConfig";
import { useGlobalContext } from "../../context/GlobalContext";
import { express_post_documents } from "../../hooks/express";
import { LoadTheDocsFromAlgolia } from "../../hooks/files";
import ZButton from "../../components/buttons/ZButton";

export default function ScreenDocumentsForRenewalPreview() {

  const {
    getLoggedUser
  } = useGlobalContext();

  const route = useRoute();
  /*let searchFor: string = "";
  if(route.params!==undefined){
    const {
      search
    } = route.params;
    searchFor = search;
  }*/

  // const [] = 

  const [search, set_search] = useState<string>('');



  /**
   * For searching in firestore we need https://www.algolia.com/
   * account that will search inside the database
   */
  const [files, set_files] = useState<IFile[]>([]);
  /**
   * Firebase loading working good
   * But if a lot of documents, then it is not good practice
   * that's why we will use express and algolia :) 
   */

  /** 
   * The firebase docs loading all per once is not good, that's why we will use algolia + express
  */
  const AlgoliaLoadTheFiles = async () => {


    /*const filesFromAlgolia: IFile[] = await LoadTheDocsFromAlgolia(
      search,
      getLoggedUser(),
      // fitlers equal:
      [
        // this mean all documents that opened is true
        // { filter_name: 'opened', value: 'true' }
      ],
      // filters not equal:
      [
        // this mean all documents where opened variable is not true
        { filter_name: 'opened', value: 'true' }
      ]

    );*/

    // console.log("filesFromAlgolia loaded:", filesFromAlgolia);

    const result = await express_post_documents("LoadAlgoliaTheCountOfTheDocumentsThatShouldRenew", { filter_userId: getLoggedUser().uid, hitsPerPage: 20, search: search }, getLoggedUser());

    console.log("result:", result);

    set_files(result.algoliaResult0.hits as IFile[]);

  }


  /*useEffect(()=>{
    
    // we don't load the documents directly from the firebase, we will use algolia
    // LoadTheDocuments();
    
    // AlgoliaLoadTheFiles();

  }, []);*/

  useEffect(() => {

    if (search === '') return;


    // AlgoliaLoadTheFiles()


    // Set up a timer to call the search function after a delay
    const timerId = setTimeout(() => {
      AlgoliaLoadTheFiles();
    }, 500); // Wait for 500 milliseconds after the user stops typing

    // Return a cleanup function
    // This function runs if the component unmounts or if the `search` dependency changes again
    return () => {
      // Clear the previous timer to prevent it from firing
      clearTimeout(timerId);
    };



  }, [search]);

  useEffect(() => {

    if (search !== '') return;
    AlgoliaLoadTheFiles()

  }, [search]);

  /*useEffect(()=>{
    set_searchValue(search)
  }, []);*/

  return <ScreenContainer
    /*FlatListItems={[
      {
        itemType: ''
      }
    ]}*/
    header={
      <ScreenHeaderTitleBack
        title="Documents For Renewal"
        backRoute="TabDocuments"
        backRouteScreen="DocumentsHome"
        bottomElement={
          <ZSearch
            spaceVerticalType="add-space-on-top"
            onSearchChanged={(s: string) => {
              // AlgoliaLoadTheFiles()
              set_search(s);
            }} />}
      />
    }
    footer={
      <FooterWhiteShadow />
    }
  >


    {/*<ZButton color="dark" title="Load Temp" onPress={() => {
      AlgoliaLoadTheFiles()
    }} />*/}

    <FilesGrid

      // files={Array.from({ length: 15 + 1 }, (_, i) => i)} 
      files={files}
      typeOfTheList="new-files"


    />

  </ScreenContainer>
}