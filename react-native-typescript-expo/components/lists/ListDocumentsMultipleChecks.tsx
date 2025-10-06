import { Text, TouchableOpacity, View } from "react-native";
import { PixelScalable } from "../../hooks/Template";
import { Image } from "react-native";
import { PlusJakartaSans_500, PlusJakartaSans_600, PlusJakartaSans_700 } from "../../hooks/Texts";
import ZIcon from "../icons/icons";
import { useEffect, useState } from "react";
import { IFile } from "../../interface/Files";
import { formatBytes } from "../../hooks/files";

const demo_icon_file = require('./../../assets/images/icon-pdf.png');

const LDMCItem = (
  {
    file,
    onCheckUncheck
  }
    :
    {
      file: IFile,
      onCheckUncheck: (checked: boolean, fileId: string) => void
    }
) => {

  const [checked, set_checked] = useState<boolean>(false);

  useEffect(() => {
    onCheckUncheck(checked, file.objectID as string)

    console.log("LDMCItem: ", checked, file.objectID as string);

  }, [checked]);

  return <View


    style={[
      {
        padding: PixelScalable(14),
        backgroundColor: '#F5F5F5',
        borderWidth: 1,
        borderStyle: 'solid',
        borderColor: '#E6E6EC',
        marginBottom: PixelScalable(8),
        borderRadius: PixelScalable(18),

        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
      }
    ]}>
    <Image
      source={demo_icon_file}
      style={[
        {
          width: PixelScalable(40),
          height: PixelScalable(40)
        }
      ]}
    />
    <View style={[
      {
        flex: 1,
        marginInline: PixelScalable(12)
      }
    ]}>
      <Text style={[
        {
          fontSize: PixelScalable(16),
          lineHeight: PixelScalable(16 * 1.4),
          fontFamily: PlusJakartaSans_600,
          color: "#32302C"
        }
      ]}>{file.fileNameOriginal}</Text>
      <Text style={[
        {
          fontFamily: PlusJakartaSans_500,
          fontSize: PixelScalable(14),
          lineHeight: PixelScalable(14 * 1.1),
          color: '#6C6B6E'
        }
      ]}>{
          formatBytes(file.size as number, 1)
        }</Text>
    </View>
    <TouchableOpacity

      onPress={() => {
        set_checked(!checked)
      }}

      style={[
        {
          width: PixelScalable(44),
          height: PixelScalable(44),
          borderRadius: PixelScalable(.5 * 44),
          backgroundColor: checked ? "#171717" : '#FFFFFF',
          borderWidth: 1,
          borderStyle: 'solid',
          borderColor: checked ? "#171717" : 'rgba(55, 53, 47, 0.09)',
          alignItems: 'center',
          justifyContent: 'center'
        }
      ]}>
      {
        checked === true ?
          <ZIcon
            type="check"
            width={PixelScalable(20)}
            height={PixelScalable(20)}
            color="#FFFFFF"
          />
          :
          <ZIcon
            type="plus"
            width={PixelScalable(20)}
            height={PixelScalable(20)}
            color="#55534E"
          />
      }

    </TouchableOpacity>
  </View>
}

export default function ListDocumentsMultipleChecks(
  {
    files,
    onCheckUncheck
  }
    :
    {
      files: IFile[],
      onCheckUncheck: (checked: boolean, fileId: string) => void
    }
) {
  return <View>

    {
      // [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((obj, key: number) => {
      files.map((file: IFile, key: number) => {
        return <LDMCItem
          file={file}
          onCheckUncheck={(checked: boolean, fileId: string) => {
            onCheckUncheck(checked, fileId)
          }}
          key={`document-item-${key}`}
        />
      })
    }

  </View>
}