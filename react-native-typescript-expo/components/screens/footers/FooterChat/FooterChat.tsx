import { KeyboardAvoidingView, Platform, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { PixelScalable, TScreenContainer } from "../../../../hooks/Template";
import ZInput from "../../../inputs/ZInput";
import { PlusJakartaSans_400 } from "../../../../hooks/Texts";
import { useRef, useState } from "react";
import ZIcon from "../../../icons/icons";
import FilesAttachedList from "./FilesAttachedList";
import { useNavigation } from '@react-navigation/native';
import {
  // EChatItemType, 
  EChatScreenType,
  IAttachedDocument,
  // IChatItem, 
  IChatQuestion
} from "../../../../interface/Chat";
// import { IFlatList } from "../../../../interface/FlatListInterface";
import { useChatContext } from "../../../../context/ChatContext";
// import { express_post_documents } from "../../../../hooks/express";
import { useGlobalContext } from "../../../../context/GlobalContext";
import FooterChatButtonAttachNewFiles from "./FooterChatButtonAttachNewFiles";
import { IFile } from "../../../../interface/Files";
// import { AddChatItemForDocument } from "../../../../hooks/chat";

export default function FooterChat(
  {
    /*// parentDocumentId take affect when IsForScreenType === document-id-based
    parentDocumentId,
    // documents_IDs will hold all ids of the documents attached to the chat system
    documents_IDs,
    // onAfterAddingQuestion

    IsForScreenType,*/
  }
    :
    {
      /*parentDocumentId?: string,
      documents_IDs?: string[],
      // onAfterAddingQuestion: (chatItem: IFlatList[]) => void
      IsForScreenType: EChatScreenType,*/
    }
) {

  const {
    getLoggedUser,
    // attachedFiles,
    // set_attachedFiles
  } = useGlobalContext();




  const {

    // questionString,
    // set_questionString,

    QuestionIsLoading,
    // set_QuestionIsLoading,
    AskQuestion,
    // generate_flat_list_item_unique_id,


  } = useChatContext();


  // We need ref to abourt controller so we will abort the searching 
  const abortControllerRef = useRef<AbortController | null>(null);


  // const [chatQuestion, set_chatQuestion] = useState<string>('Tell me Sumarize of the attached files');
  const [inputFocused, set_inputFocused] = useState<boolean>(false);
  // const [questionStarted, set_questionStarted] = useState<boolean>(false);
  const [localQuestionString, set_localQuestionString] = useState<string>("");

  const [questionBackup, set_questionBackup] = useState<
    {
      _attachedFilesFinishedCount: number,
      _localAttachedFiles: IFile[],
      _filesReadyToBeAttached: IAttachedDocument[],
      _localQuestionString: string

    }
  >({
    _attachedFilesFinishedCount: 0,
    _localAttachedFiles: [],
    _filesReadyToBeAttached: [],
    _localQuestionString: ""
  });





  const navigation = useNavigation()

  const [localAttachedFiles, set_localAttachedFiles] = useState<IFile[]>([]);

  const [attachedFilesFinishedCount, set_attachedFilesFinishedCount] = useState<number>(0);
  const [filesReadyToBeAttached, set_filesReadyToBeAttached] = useState<IAttachedDocument[]>([]);

  const AskQuestionButtonIsDisabled = (): boolean => {
    if (localQuestionString === "" && !QuestionIsLoading) {
      return true;
    }
    if (localAttachedFiles.length > 0 && attachedFilesFinishedCount < localAttachedFiles.length) {
      return true;
    }
    return false;
  }

  // const AddChatItemToTheDocument = 

  const __AskQuestion__ = async () => {

    // don't delete for now because we need for testing
    // set_localQuestionString("");

    /*const newAttachedFiles: IAttachedDocument[] = [];
    for (const file of attachedFiles) {
      newAttachedFiles.push(
        {
          documentId: file.objectID as string,
          fileName: file.fileName as string
        }
      );
    }*/

    const newController = new AbortController();
    abortControllerRef.current = newController;
    // newController.signal
    // const signal: AbortSignal = null;

    console.log(">>>>> FooterChat.tsx <<<<< Ask the question");



    /**
     * Need backup of the question in case asking question is paused
     */
    set_questionBackup({
      _attachedFilesFinishedCount: attachedFilesFinishedCount,
      _localAttachedFiles: localAttachedFiles,
      _filesReadyToBeAttached: filesReadyToBeAttached,
      _localQuestionString: localQuestionString
    });
    set_attachedFilesFinishedCount(0);
    // set_attachedFiles([]);
    set_localAttachedFiles([]);
    set_filesReadyToBeAttached([]);
    set_localQuestionString("");



    await AskQuestion(

      localQuestionString,
      filesReadyToBeAttached,
      newController.signal
      // getLoggedUser().uid
    );

    abortControllerRef.current = null;




  }

  const __StopQuestion__ = async () => {


    console.log(">>>>>__StopQuestion__<<<<");

    if (abortControllerRef.current !== null) {
      console.log("Aborting the question from FooterChat.tsx:: __StopQuestion__");
      abortControllerRef.current.abort();
    }

    set_attachedFilesFinishedCount(questionBackup._attachedFilesFinishedCount);
    // set_attachedFiles([]);
    set_localAttachedFiles(questionBackup._localAttachedFiles);
    set_filesReadyToBeAttached(questionBackup._filesReadyToBeAttached);
    set_localQuestionString(questionBackup._localQuestionString);
  }


  return <View
    // behavior={Platform.OS ? 'padding' : 'height'}
    style={[
      {
        paddingTop: PixelScalable(20),
        paddingBottom: PixelScalable(32),
        paddingInline: TScreenContainer.paddingHorizontal
      }
    ]}>



    <View style={[
      {
        backgroundColor: '#F5F5F5',
        borderStyle: 'solid',
        borderWidth: 1,
        borderColor: '#E6E6EC',
        borderRadius: PixelScalable(18),
        // padding: PixelScalable(16)
      }
    ]}>

      <FilesAttachedList
        attachedFiles={localAttachedFiles}
        totalCountFinishedFiles={attachedFilesFinishedCount}
        set_totalCountFinishedFiles={set_attachedFilesFinishedCount}
        /*onUploadingFilesChange={(countFinishedFiles: number) => {
          set_attachedFilesFinishedCount(countFinishedFiles)
        }}*/
        onDocumentIdReadyForSingleDocument={(
          file: IFile,
          documentId: string,
          AddOrRemove: "add" | "remove"
        ) => {

          if (AddOrRemove === "add") {
            set_filesReadyToBeAttached(
              [
                ...filesReadyToBeAttached,
                {
                  documentId: documentId,
                  fileName: file.fileNameOriginal as string,
                  file: file
                }
              ]
            )
          }
          else if (AddOrRemove === "remove") {
            const newAttachedFiles: IAttachedDocument[] = filesReadyToBeAttached.filter(item => item.documentId !== documentId);
            set_filesReadyToBeAttached([...newAttachedFiles]);
          }

        }}
      />

      {
        // <Text>This will be footer chat</Text>
      }
      <View style={[
        {
          position: "relative"
        }
      ]}>
        <ZInput
          // valueOut={questionString}
          // valueOutSet={set_questionString}
          valueOut={localQuestionString}
          valueOutSet={set_localQuestionString}

          readOnly={QuestionIsLoading === true}

          style={[
            { marginBottom: 0 }
          ]}
          multiline={true}
          inputContainerStyle={[
            {
              backgroundColor: 'transparent',
              borderWidth: 0,
              borderColor: 'transparent'
            }
          ]}
          inputStyle={[
            {
              paddingInline: PixelScalable(16),
              paddingBlock: PixelScalable(16 + 8),
              paddingRight: PixelScalable(
                0
                + 120 // tools width
                + 16 // padding right top 
                + 16 // padding left extra left of the tools
              )
              // backgroundColor:'red'
            },
            (QuestionIsLoading === true ? {
              pointerEvents: 'none',
              opacity: .6
            } : {})
          ]}
          rounded={false}
          onFocus={() => {
            set_inputFocused(true);
          }}
          onBlur={() => {
            set_inputFocused(false);
          }}
        />
        {
          // ask koda label started
        }
        <View style={[
          {
            position: 'absolute',
            display:
              localQuestionString !== ''
                // || inputFocused===true 
                ?
                'none'
                :
                'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'flex-start',
            left: 0,
            top: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
            paddingLeft: PixelScalable(16)
          }
        ]}>
          <Text style={[
            {
              color: '#989A9C',
              fontFamily: PlusJakartaSans_400,
              fontSize: PixelScalable(16),
              lineHeight: PixelScalable(24),
              width: '100%'
            }
          ]}>
            <Text>Ask</Text> <Text style={[
              {
                color: '#000000'
              }
            ]}>KODA</Text> <Text>anything...</Text>
          </Text>
        </View>
        {
          // ask koda label ended
        }

        {
          // tools started
        }
        <View style={[
          {
            // backgroundColor: 'red',
            position: 'absolute',
            right: 0,
            top: 0,
            height: '100%',
            paddingRight: PixelScalable(16),
            // width: PixelScalable(120),
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'flex-end',
          }
        ]}>

          <View style={[
            {
              flexDirection: 'row',
              alignItems: 'center'
            }
          ]}>
            <TouchableOpacity style={[
              {
                marginRight: PixelScalable(6)
              }
            ]}>
              <ZIcon type="microphone" color="#171717" width={PixelScalable(24)} height={PixelScalable(24)} />
            </TouchableOpacity>
            {/*<TouchableOpacity>
              <ZIcon type="paperclip" color="#171717" width={PixelScalable(24)} height={PixelScalable(24)} />
            </TouchableOpacity>*/}
            <FooterChatButtonAttachNewFiles
              attachedFiles={localAttachedFiles}
              set_attachedFiles={set_localAttachedFiles}
            />
          </View>

          <View
            style={
              [
                {
                  borderRightColor: 'rgba(85, 83, 78, 0.2)',
                  borderRightWidth: 1,
                  borderStyle: 'solid',
                  height: PixelScalable(24),
                  marginInline: PixelScalable(12)
                }
              ]
            }
          />

          <TouchableOpacity

            onPress={() => {
              // navigation.navigate("TabChat", {screen:"ChatGenerating"})
              // __AskQuestion__();
              if (QuestionIsLoading) {
                __StopQuestion__();
              }
              else {
                __AskQuestion__();
              }

            }} style={[
              {
                width: PixelScalable(40),
                height: PixelScalable(40),
                borderRadius: PixelScalable(.5 * 40),
                backgroundColor: '#171717',
                alignItems: 'center',
                justifyContent: 'center',
                // marginLeft: PixelScalable(12)
                opacity: AskQuestionButtonIsDisabled() ? .3 : 1,
                pointerEvents: AskQuestionButtonIsDisabled() ? "none" : "auto",
                // display: 'none'
              }
            ]}>
            {
              QuestionIsLoading === true ?
                <View style={[
                  {
                    width: PixelScalable(13),
                    height: PixelScalable(13),
                    backgroundColor: '#FFFFFF',
                    borderRadius: PixelScalable(3)
                  }
                ]} />
                :

                <ZIcon type="arrow-narrow-up" width={PixelScalable(18)} height={PixelScalable(18)} color="#FFFFFF" />
            }
          </TouchableOpacity>
        </View>
        {
          // tools ended
        }

      </View>
    </View>

  </View>
}