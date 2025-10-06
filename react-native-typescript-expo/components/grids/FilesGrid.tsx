import { Dimensions, PixelRatio, View } from "react-native";
import ThumbnailFile from "../sliders/ThumbnailFile";
import { PixelScalable, TScreenContainer } from "../../hooks/Template";
import { IFile } from "../../interface/Files";
import ThumbnailFileLive from "../sliders/ThumbnailFileLive";

export default function FilesGrid(
  {
    files,
    typeOfTheList
  }
    :
    {
      files: IFile[],
      typeOfTheList?: 'quick-preview' | 'new-files'
    }
) {

  const { width: deviceWidth } = Dimensions.get('window');

  return <View style={[
    {
      flexDirection: 'row',
      flexWrap: 'wrap',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      // marginbottom: 88 for the footer white shadow - 30 to not be to much up
      marginBottom: PixelScalable(88 - 30)
    }
  ]}>
    {
      files.map((file: IFile, key: number) => {
        return <ThumbnailFileLive
          key={`file-${key}`}
          file={file}
          style={[
            {
              marginBottom: PixelScalable(20),
              width: PixelScalable(.5 * deviceWidth - .5 * 20 - TScreenContainer.paddingHorizontal)
            }
          ]}
        />
      })
    }
  </View>
}