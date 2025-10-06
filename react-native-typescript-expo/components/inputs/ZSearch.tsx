import { View } from "react-native";
import ZInput from "./ZInput";
import { useEffect, useState } from "react";
import { PixelScalable } from "../../hooks/Template";
import { useGlobalContext } from "../../context/GlobalContext";
import { IFile } from "../../interface/Files";
import { LoadTheDocsFromAlgolia } from "../../hooks/files";

export default function ZSearch(
  {
    placeholder,
    // valueOut,
    // valueOutSet,
    onSearchChanged,
    spaceVerticalType = "default",
    /**
     * When is true, it will search documents and will send back the list :)
     */
    doSearchDocuments,
    onSearchDocuments,
    onSearchDocumentFiltersEqual
  }
    :
    {
      placeholder?: string,
      // valueOut?: string,
      // valueOutSet?: ( s: string)=>void,
      onSearchChanged?: (s: string) => void,
      spaceVerticalType?: 'default' | 'add-space-on-top',
      doSearchDocuments?: boolean,
      onSearchDocuments?: (files: IFile[]) => void,
      onSearchDocumentFiltersEqual?: {
        filter_name: string;
        value: any;
      }[]
    }


) {

  const {
    getLoggedUser,
    globalStateChanged
  } = useGlobalContext();

  const [searchValue, set_searchValue] = useState<string>(
    // valueOut!==undefined?valueOut:''
    ''
  );
  const [changeIsMade, set_changeIsMade] = useState<boolean>(false);

  useEffect(() => {
    if (changeIsMade === false) {
      return;
    }

    if (onSearchChanged !== undefined) {
      onSearchChanged(searchValue);
    }

  }, [searchValue, changeIsMade]);


  const AlgoliaLoadTheFiles = async () => {

    try {
      console.log(">>>>>>>>>>>>>>>>>>>>> Init AlgoliaLoadTheFiles from ZSearch.tsx");
      const filesFromAlgolia: IFile[] = await LoadTheDocsFromAlgolia(
        searchValue,
        getLoggedUser(),
        onSearchDocumentFiltersEqual
      );

      // console.log("filesFromAlgolia loaded from the search component:", filesFromAlgolia);

      if (onSearchDocuments !== undefined) {
        onSearchDocuments(filesFromAlgolia)
      }
      console.log("AlgoliaLoadTheFiles from ZSearch.tsx finished");
    }
    catch (error) {
      console.log("Error seearching and loading files from search input:", error);
    }

  }
  if (doSearchDocuments === true) {

    useEffect(() => {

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

    }, [searchValue]);

    useEffect(() => {
      /*if (onSearchDocuments !== undefined) {
        onSearchDocuments([])
      }*/
      AlgoliaLoadTheFiles()
    }, [globalStateChanged]);
  }

  return <View style={[
    {
      width: '100%',
      paddingTop: spaceVerticalType === "add-space-on-top" ? PixelScalable(20) : 0,
      marginBottom: spaceVerticalType === "default" || spaceVerticalType === undefined ? PixelScalable(20) : 0,
    }
  ]}>
    <ZInput
      placeholder={placeholder !== undefined ? placeholder : 'Search any documents...'}
      icon="search"
      rounded={true}
      valueOut={searchValue}
      valueOutSet={(s: string) => {
        set_changeIsMade(true);
        set_searchValue(s);
      }}
      marginBottom={0}
    />
  </View>
}