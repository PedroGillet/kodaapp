import { Text, View } from "react-native";
import { PlusJakartaSans_700 } from "../../hooks/Texts";
import { PixelScalable } from "../../hooks/Template";
import ZSearch from "../inputs/ZSearch";
import ListDocumentsMultipleChecks from "./ListDocumentsMultipleChecks";
import { IFile } from "../../interface/Files";
import { useState } from "react";

export default function DocumentsThatNeedToBeCheckedForCategory(
  {
    onCheckUncheck
  }
    :
    {
      onCheckUncheck: (checked: boolean, fileId: string) => void
    }
) {

  const [files, set_files] = useState<IFile[]>([]);

  return <View>
    <Text style={[
      {
        fontFamily: PlusJakartaSans_700,
        fontSize: PixelScalable(16),
        lineHeight: PixelScalable(24),
        color: '#32302C',
        marginBottom: PixelScalable(16)
      }
    ]}>Add documents</Text>

    <ZSearch doSearchDocuments={true} onSearchDocuments={(filesFor: IFile[]) => {
      set_files(filesFor)
    }} />

    <ListDocumentsMultipleChecks
      files={files}
      onCheckUncheck={(checked: boolean, fileId: string) => {
        onCheckUncheck(checked, fileId);
        /*const FieldsIds:string[] = CategoryDocumentsCheckedFor.current as string[];
        if (checked) {
FieldsIds.push( fileId );
        }
        else {
          FieldsIds.splice(FieldsIds.indexOf(fileId), 1);
        }*/
      }}
    />

  </View>
}