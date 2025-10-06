import { useEffect, useRef } from "react";
import { Alert, Animated, Easing, Image, ImageSourcePropType, ImageStyle, StyleProp, View, ViewStyle } from "react-native";
import { SvgXml } from "react-native-svg"


/*export const ButtonTypes = {
  PRIMARY: 'primary',
  SECONDARY: 'secondary',
  DARK: 'dark',
  OUTLINE_GOOGLE_LOGIN: 'outline-google-login',
} as const; // <-- Crucial for type safety!

// This extracts the union type of all values: 'primary' | 'secondary' | 'dark' | 'outline-google-login'
export type ButtonType = typeof ButtonTypes[keyof typeof ButtonTypes];*/
const ZIconTypes = {
  google: 'google',
  apple: 'apple',
  arrow_narrow_left: 'arrow-narrow-left',
  arrow_narrow_up: 'arrow-narrow-up',
  arrow_plan: 'arrow-plan',
  eye_password_line: "eye-password-line",
  folder_documents: "folder-documents",
  folder_not_active: "folder-not-active",
  folder_active: 'folder-active',
  scan: 'scan',
  scan_light: 'scan-light',
  check_circle_green: 'check-circle-green',
  check: 'check',
  check_boxed: 'check-boxed',
  envelope: 'envelope',
  phone: 'phone',
  whatsapp: 'whatsapp',
  bell_red_circle: 'bell-red-circle',
  stars: 'stars',
  search: 'search',
  icon_folder_filled: 'icon-folder-filled.png',
  message: 'message',
  logout: 'logout',
  logout_light: 'logout-light',
  logout_active: "logout-active",
  settings: 'settings',
  settings_active: 'settings-active',
  // plus_white: 'plus-white',
  // plus_dark: 'plus-dark',
  plus: 'plus',
  time_square: 'time-square',
  x_close: 'x-close',
  x3_dots_vertical: 'x3-dots-vertical',
  download: 'download',
  edit: 'edit',
  edit2: 'edit-2',
  copy: 'copy',
  star: 'star',
  printer: 'printer',
  trash: 'trash',
  trash_light: 'trash-light',
  icon_robot: 'icon-robot',
  document_add: 'document-add',
  burger: 'burger',
  archive: 'archive',
  paperclip: 'paperclip',
  microphone: 'microphone',
  chevron: 'chevron',
  refresh: 'refresh',
  like: 'like',
  danger: 'danger',
  key: 'key',
  key_filled: "key-filled",
  bell: 'bell',
  clean: 'clean',
  coins: 'coins',
  save: 'save',
  user: 'user',
  pencil_ai: "pencil-ai",
  icon_box_moon: 'box-moon',
  icon_check_double: 'check-double',
  shield: "shield",
  rocket: "rocket",
  alert_circle: "alert-circle"
} as const;
export type ZIconType = typeof ZIconTypes[keyof typeof ZIconTypes];

const icon_folder_filled: ImageSourcePropType = require('./../../assets/images/icon-folder-filled.png');


export default function ZIcon(
  {
    type,
    width,
    height,
    style,
    color,
    styleContainer,
    rotateAnimation,
    opacityAnimation
  }
    :
    {
      type: ZIconType,
      width?: number,
      height?: number,
      style?: StyleProp<ViewStyle>,
      color?: string,
      styleContainer?: StyleProp<ViewStyle>,
      rotateAnimation?: number,
      opacityAnimation?: number
    }
) {

  let iconPropsWidth = {};
  let iconPropsHeight = {};
  if (iconPropsWidth !== undefined) {
    iconPropsWidth = { width: width };
  }
  if (iconPropsHeight !== undefined) {
    iconPropsHeight = { height: height };
  }

  const outStyle = (style !== undefined ? style : {});

  const rotateValue = useRef(new Animated.Value(0)).current;
  const opacityValue = useRef(new Animated.Value(1)).current;

  const rotateInterpolate = rotateValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg']
  });

  const animatedStyle = {
    opacity: opacityValue,
    transform: [{ rotate: rotateInterpolate }],
  }
  useEffect(() => {
    if (rotateAnimation !== undefined) {
      Animated.timing(rotateValue, {
        toValue: rotateAnimation,
        duration: 300,
        easing: Easing.linear,
        useNativeDriver: true
      }).start();
    }
    if (opacityAnimation !== undefined) {

      Animated.timing(opacityValue, {
        toValue: opacityAnimation,
        duration: 300,
        easing: Easing.linear,
        useNativeDriver: true
      }).start();
    }
  }, [rotateAnimation, opacityAnimation])

  const _container = (icon: React.ReactNode) => {
    if (rotateAnimation !== undefined || opacityAnimation !== undefined)
      return <Animated.View style={[
        {
          // backgroundColor: 'red'
          transformOrigin: 'origin',
          position: 'relative'
        },
        animatedStyle,
        (styleContainer !== undefined ? styleContainer : {})
      ]}>{icon}</Animated.View>
    else return <View style={[
      {
        // backgroundColor: 'red'
        transformOrigin: 'origin',
        position: 'relative'
      },
      // animatedStyle,
      (styleContainer !== undefined ? styleContainer : {})
    ]}>{icon}</View>
  }


  if (type.indexOf('.png') !== -1) {
    return _container(<Image
      source={getImageSourceByType(type) as ImageSourcePropType}
      style={
        [
          outStyle as StyleProp<ImageStyle>,
          {
            width: width,
            height: height
          }
        ]
      }
    />)
  }


  const XMLIconSource: string = ___ZIcon_SVG_XMLsource(type, color);
  if (XMLIconSource === '') {
    Alert.alert(`ZIcon Error`, `ZIcon XML Icon Source is empty, icon type: ${type}`);
    return null
  }

  /*return <SvgXml 
        style={style}
        xml={XMLIconSource} 
            {...iconPropsWidth}
            {...iconPropsHeight}
          />;*/
  return _container(<SvgXml
    style={style}
    xml={XMLIconSource}
    {...iconPropsWidth}
    {...iconPropsHeight}
  />);

  {/*<Animated.View style={[
    {
      // backgroundColor: 'red'
      transformOrigin: 'origin'
    },
    (styleContainer!==undefined?styleContainer:{})
  ]}>
    <SvgXml 
      style={style}
      xml={XMLIconSource} 
          {...iconPropsWidth}
          {...iconPropsHeight}
        />
  </Animated.View>*/}
}



// png icons:
const getImageSourceByType = (type: ZIconType): ImageSourcePropType => {
  if (type === 'icon-folder-filled.png')
    return icon_folder_filled;
  // return null;

  // in any case: 
  return icon_folder_filled;
}


// svg icons
const ___ZIcon_SVG_XMLsource = (type: ZIconType, color?: string) => {

  const _color = color !== undefined ? color : "#323232";



  if (type === 'google')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
          <g clip-path="url(#clip0_245_3275)">
          <path d="M23.7663 12.2765C23.7663 11.4608 23.7001 10.6406 23.559 9.83813H12.2402V14.4591H18.722C18.453 15.9495 17.5888 17.2679 16.3233 18.1056V21.104H20.1903C22.4611 19.014 23.7663 15.9274 23.7663 12.2765Z" fill="#4285F4"/>
          <path d="M12.2401 24.0008C15.4766 24.0008 18.2059 22.9382 20.1945 21.1039L16.3276 18.1055C15.2517 18.8375 13.8627 19.252 12.2445 19.252C9.11388 19.252 6.45946 17.1399 5.50705 14.3003H1.5166V17.3912C3.55371 21.4434 7.7029 24.0008 12.2401 24.0008Z" fill="#34A853"/>
          <path d="M5.50277 14.3002C5.00011 12.8099 5.00011 11.196 5.50277 9.70569V6.61475H1.51674C-0.185266 10.0055 -0.185266 14.0004 1.51674 17.3912L5.50277 14.3002Z" fill="#FBBC04"/>
          <path d="M12.2401 4.74966C13.9509 4.7232 15.6044 5.36697 16.8434 6.54867L20.2695 3.12262C18.1001 1.0855 15.2208 -0.034466 12.2401 0.000808666C7.7029 0.000808666 3.55371 2.55822 1.5166 6.61481L5.50264 9.70575C6.45064 6.86173 9.10947 4.74966 12.2401 4.74966Z" fill="#EA4335"/>
          </g>
          <defs>
          <clipPath id="clip0_245_3275">
          <rect width="24" height="24" fill="white"/>
          </clipPath>
          </defs>
          </svg>`;
  if (type === 'apple')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
<path d="M20.8428 17.1449C20.5101 17.9135 20.1163 18.6211 19.66 19.2715C19.0381 20.1583 18.5288 20.7721 18.1364 21.113C17.528 21.6724 16.8762 21.959 16.1782 21.9753C15.6771 21.9753 15.0728 21.8327 14.3693 21.5434C13.6636 21.2555 13.015 21.113 12.422 21.113C11.8 21.113 11.133 21.2555 10.4195 21.5434C9.70493 21.8327 9.12928 21.9834 8.68916 21.9984C8.01981 22.0269 7.35264 21.7322 6.68668 21.113C6.26164 20.7422 5.72999 20.1067 5.09309 19.2063C4.40976 18.2449 3.84796 17.13 3.40784 15.8589C2.93648 14.486 2.7002 13.1565 2.7002 11.8694C2.7002 10.3951 3.01878 9.12345 3.65689 8.05784C4.1584 7.20191 4.82557 6.52672 5.66059 6.03105C6.49562 5.53539 7.39786 5.2828 8.36949 5.26664C8.90114 5.26664 9.59833 5.43109 10.4647 5.75429C11.3287 6.07858 11.8834 6.24303 12.1266 6.24303C12.3085 6.24303 12.9247 6.05074 13.9694 5.66738C14.9573 5.31186 15.7911 5.16466 16.4742 5.22264C18.3251 5.37202 19.7157 6.10167 20.6405 7.41619C18.9851 8.4192 18.1662 9.82403 18.1825 11.6262C18.1975 13.03 18.7067 14.1981 19.7076 15.1256C20.1611 15.5561 20.6676 15.8888 21.2312 16.1251C21.109 16.4795 20.98 16.819 20.8428 17.1449ZM16.5978 0.440369C16.5978 1.54062 16.1958 2.56792 15.3946 3.51878C14.4277 4.64917 13.2582 5.30236 11.99 5.19929C11.9738 5.06729 11.9645 4.92837 11.9645 4.78239C11.9645 3.72615 12.4243 2.59576 13.2408 1.67152C13.6485 1.20356 14.167 0.814453 14.7957 0.504058C15.4231 0.198295 16.0166 0.0292007 16.5747 0.000244141C16.591 0.147331 16.5978 0.294426 16.5978 0.440355V0.440369Z" fill="black"/>
</svg>`;
  if (type === 'arrow-narrow-left') return `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
<path d="M16.6663 10H3.33301M3.33301 10L8.33301 15M3.33301 10L8.33301 5" stroke="#55534E" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;
  if (type === 'eye-password-line')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
<path d="M17.3329 9.34632L17.8812 9.04644L17.3329 9.34632ZM17.3328 10.6538L17.8812 10.9537L17.3328 10.6538ZM2.66715 9.3462L3.2155 9.64609L2.66715 9.3462ZM2.66714 10.6537L2.11878 10.9536L2.66714 10.6537ZM16.2697 6.92422C16.0225 6.68325 15.6268 6.68825 15.3858 6.93539C15.1449 7.18253 15.1499 7.57823 15.397 7.8192L16.2697 6.92422ZM8.0719 14.133C7.73754 14.0473 7.39698 14.2488 7.31125 14.5832C7.22552 14.9176 7.42707 15.2581 7.76143 15.3439L8.0719 14.133ZM12.17 5.28428L12.0082 5.88799L12.17 5.28428ZM5.89387 13.9241L5.58645 14.4682L6.25396 13.4132L5.89387 13.9241ZM2.66715 9.3462L3.2155 9.64609C4.52628 7.24932 7.07325 5.625 9.99997 5.625V5V4.375C6.59901 4.375 3.64039 6.26405 2.1188 9.04631L2.66715 9.3462ZM17.3328 10.6538L16.7845 10.3539C15.4737 12.7507 12.9268 14.375 10 14.375V15V15.625C13.401 15.625 16.3596 13.7359 17.8812 10.9537L17.3328 10.6538ZM17.3329 9.34632L16.7845 9.6462C16.9052 9.86685 16.9052 10.1333 16.7845 10.3539L17.3328 10.6538L17.8812 10.9537C18.2063 10.3593 18.2063 9.64082 17.8812 9.04644L17.3329 9.34632ZM2.66715 9.3462L2.1188 9.04631C1.79374 9.64068 1.79373 10.3592 2.11878 10.9536L2.66714 10.6537L3.2155 10.3538C3.09483 10.1332 3.09483 9.86674 3.2155 9.64609L2.66715 9.3462ZM15.8333 7.37171L15.397 7.8192C15.9456 8.35406 16.4145 8.96956 16.7845 9.6462L17.3329 9.34632L17.8812 9.04644C17.451 8.25983 16.9063 7.54503 16.2697 6.92422L15.8333 7.37171ZM10 15V14.375C9.33349 14.375 8.68755 14.2909 8.0719 14.133L7.91667 14.7384L7.76143 15.3439C8.47769 15.5275 9.22791 15.625 10 15.625V15ZM9.99997 5V5.625C10.6955 5.625 11.3686 5.71659 12.0082 5.88799L12.17 5.28428L12.3318 4.68058C11.5875 4.48116 10.8057 4.375 9.99997 4.375V5ZM4.53255 12.9645L4.94163 12.492C4.24607 11.8898 3.65959 11.1659 3.2155 10.3538L2.66714 10.6537L2.11878 10.9536C2.63502 11.8975 3.3162 12.7381 4.12347 13.437L4.53255 12.9645ZM5.89387 13.9241L6.20129 13.3799C5.75151 13.1258 5.32967 12.8279 4.94163 12.492L4.53255 12.9645L4.12347 13.437C4.57394 13.827 5.06383 14.173 5.58645 14.4682L5.89387 13.9241ZM4.53255 12.9645L4.17246 13.4753L5.53378 14.4349L5.89387 13.9241L6.25396 13.4132L4.89264 12.4537L4.53255 12.9645ZM12.17 5.28428L12.0082 5.88799C12.6057 6.04809 13.1747 6.27799 13.7059 6.56849L14.0058 6.02014L14.3057 5.47179C13.6883 5.13417 13.0267 4.8668 12.3318 4.68058L12.17 5.28428Z" fill="${_color}" fill-opacity="0.6"/>
<path d="M16.2207 3.72021L3.7207 16.2202" stroke="${_color}" stroke-opacity="0.6" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M7.5 10C7.5 8.61929 8.61929 7.5 10 7.5" stroke="${_color}" stroke-opacity="0.6" stroke-width="1.25" stroke-linecap="round"/>
</svg>`;
  if (type === 'folder-documents')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="86" height="80" viewBox="0 0 86 80" fill="none">
<foreignObject x="-17.7411" y="-18.7596" width="121.482" height="117.519"><div xmlns="http://www.w3.org/1999/xhtml" style="backdrop-filter:blur(9.38px);clip-path:url(#bgblur_0_412_16650_clip_path);height:100%;width:100%"></div></foreignObject><g filter="url(#filter0_i_412_16650)" data-figma-bg-blur-radius="18.7596">
<path d="M54.0418 0C54.3755 7.43219e-05 54.7008 0.104133 54.9725 0.297852C56.6874 1.52179 58.7417 2.17969 60.8486 2.17969H69.9725C78.5337 2.17969 85.361 9.32977 84.9647 17.8818L82.7488 65.6875C82.3774 73.697 75.7757 79.9998 67.7576 80H18.242C10.2239 79.9998 3.6222 73.697 3.2508 65.6875L1.03498 17.8818C0.638676 9.32977 7.46591 2.17969 16.0272 2.17969H25.1483C27.2557 2.17969 29.3106 1.52181 31.0262 0.297852C31.298 0.103963 31.624 0 31.9578 0H54.0418Z" fill="url(#paint0_linear_412_16650)"/>
</g>
<g filter="url(#filter1_d_412_16650)">
<rect x="6.52344" y="8.75549" width="72.9535" height="61.7299" rx="4.12835" fill="white"/>
<rect x="6.69545" y="8.92751" width="72.6095" height="61.3859" rx="3.95634" stroke="#EDEDED" stroke-width="0.344029"/>
<rect x="10.3076" y="18.3756" width="64.3982" height="2.40506" rx="1.20253" fill="#E2E2E0"/>
<rect x="10.3076" y="22.384" width="25.8924" height="2.40506" rx="1.20253" fill="#E2E2E0"/>
</g>
<foreignObject x="-17.9935" y="9.48866" width="121.987" height="89.271"><div xmlns="http://www.w3.org/1999/xhtml" style="backdrop-filter:blur(9.38px);clip-path:url(#bgblur_1_412_16650_clip_path);height:100%;width:100%"></div></foreignObject><g filter="url(#filter2_in_412_16650)" data-figma-bg-blur-radius="18.7596">
<path d="M0.781777 35.052C0.525415 31.3735 3.44036 28.2483 7.1278 28.2483L28.1323 28.2483C28.9504 28.2483 29.7489 28.4986 30.4206 28.9656L33.1409 30.857L43.0187 30.868L52.8567 30.8593L55.4109 29.01C56.0947 28.5149 56.9174 28.2483 57.7617 28.2483H78.8722C82.5596 28.2483 85.4745 31.3735 85.2182 35.052L82.4982 74.0808C82.2659 77.4144 79.4939 80 76.1522 80H9.84779C6.50611 80 3.73408 77.4144 3.50176 74.0808L0.781777 35.052Z" fill="url(#paint1_linear_412_16650)" fill-opacity="0.6"/>
</g>
<defs>
<filter id="filter0_i_412_16650" x="-17.7411" y="-18.7596" width="121.482" height="117.519" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="0.375193"/>
<feGaussianBlur stdDeviation="0.750385"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="shape" result="effect1_innerShadow_412_16650"/>
</filter>
<clipPath id="bgblur_0_412_16650_clip_path" transform="translate(17.7411 18.7596)"><path d="M54.0418 0C54.3755 7.43219e-05 54.7008 0.104133 54.9725 0.297852C56.6874 1.52179 58.7417 2.17969 60.8486 2.17969H69.9725C78.5337 2.17969 85.361 9.32977 84.9647 17.8818L82.7488 65.6875C82.3774 73.697 75.7757 79.9998 67.7576 80H18.242C10.2239 79.9998 3.6222 73.697 3.2508 65.6875L1.03498 17.8818C0.638676 9.32977 7.46591 2.17969 16.0272 2.17969H25.1483C27.2557 2.17969 29.3106 1.52181 31.0262 0.297852C31.298 0.103963 31.624 0 31.9578 0H54.0418Z"/>
</clipPath><filter id="filter1_d_412_16650" x="3.71753" y="7.55296" width="78.5654" height="67.3417" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feMorphology radius="1.20253" operator="dilate" in="SourceAlpha" result="effect1_dropShadow_412_16650"/>
<feOffset dy="1.60337"/>
<feGaussianBlur stdDeviation="0.801687"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.267346 0 0 0 0 0.267346 0 0 0 0 0.267346 0 0 0 0.16 0"/>
<feBlend mode="hard-light" in2="BackgroundImageFix" result="effect1_dropShadow_412_16650"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_412_16650" result="shape"/>
</filter>
<filter id="filter2_in_412_16650" x="-17.9935" y="9.48866" width="121.987" height="89.271" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="0.375193"/>
<feGaussianBlur stdDeviation="0.750385"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="shape" result="effect1_innerShadow_412_16650"/>
<feTurbulence type="fractalNoise" baseFrequency="3.3316211700439453 3.3316211700439453" stitchTiles="stitch" numOctaves="3" result="noise" seed="4517"/>
<feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise"/>
<feComponentTransfer in="alphaNoise" result="coloredNoise1">
<feFuncA type="discrete" tableValues="0 0 0 0 0 0 0 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 "/>
</feComponentTransfer>
<feComposite operator="in" in2="effect1_innerShadow_412_16650" in="coloredNoise1" result="noise1Clipped"/>
<feFlood flood-color="rgba(108, 108, 108, 0.1)" result="color1Flood"/>
<feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1"/>
<feMerge result="effect2_noise_412_16650">
<feMergeNode in="effect1_innerShadow_412_16650"/>
<feMergeNode in="color1"/>
</feMerge>
</filter>
<clipPath id="bgblur_1_412_16650_clip_path" transform="translate(17.9935 -9.48866)"><path d="M0.781777 35.052C0.525415 31.3735 3.44036 28.2483 7.1278 28.2483L28.1323 28.2483C28.9504 28.2483 29.7489 28.4986 30.4206 28.9656L33.1409 30.857L43.0187 30.868L52.8567 30.8593L55.4109 29.01C56.0947 28.5149 56.9174 28.2483 57.7617 28.2483H78.8722C82.5596 28.2483 85.4745 31.3735 85.2182 35.052L82.4982 74.0808C82.2659 77.4144 79.4939 80 76.1522 80H9.84779C6.50611 80 3.73408 77.4144 3.50176 74.0808L0.781777 35.052Z"/>
</clipPath><linearGradient id="paint0_linear_412_16650" x1="43.319" y1="-11.5423" x2="43.319" y2="93.1343" gradientUnits="userSpaceOnUse">
<stop stop-color="#292929"/>
<stop offset="1"/>
</linearGradient>
<linearGradient id="paint1_linear_412_16650" x1="43.3246" y1="30.2406" x2="43.3246" y2="87.1394" gradientUnits="userSpaceOnUse">
<stop stop-color="#434343"/>
<stop offset="0.658352"/>
</linearGradient>
</defs>
</svg>`;
  if (type === 'scan')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="25" height="24" viewBox="0 0 25 24" fill="none">
<path d="M21.5 8.85V7C21.5 4.79086 19.7091 3 17.5 3H15.65M21.5 15.15V17C21.5 19.2091 19.7091 21 17.5 21H15.65M9.35 21H7.5C5.29086 21 3.5 19.2091 3.5 17V15.15M3.5 8.85V7C3.5 4.79086 5.29086 3 7.5 3H9.35" stroke="${_color}" stroke-width="1.5" stroke-linecap="round"/>
<path d="M22.5 12L2.5 12" stroke="${_color}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;
  if (type === 'check-circle-green') return `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
<g clip-path="url(#clip0_412_16765)">
<g clip-path="url(#clip1_412_16765)">
<path d="M6.24984 10L8.74984 12.5L13.7498 7.50002M18.3332 10C18.3332 14.6024 14.6022 18.3334 9.99984 18.3334C5.39746 18.3334 1.6665 14.6024 1.6665 10C1.6665 5.39765 5.39746 1.66669 9.99984 1.66669C14.6022 1.66669 18.3332 5.39765 18.3332 10Z" stroke="${_color}" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
</g>
</g>
<defs>
<clipPath id="clip0_412_16765">
<rect width="20" height="20" rx="10" fill="white"/>
</clipPath>
<clipPath id="clip1_412_16765">
<rect width="20" height="20" fill="white"/>
</clipPath>
</defs>
</svg>`;
  if (type === 'scan-light')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="21" height="20" viewBox="0 0 21 20" fill="none">
<path d="M17.9995 7.375V5.83333C17.9995 3.99238 16.5071 2.5 14.6662 2.5H13.1245M17.9995 12.625V14.1667C17.9995 16.0076 16.5071 17.5 14.6662 17.5H13.1245M7.87451 17.5H6.33284C4.4919 17.5 2.99951 16.0076 2.99951 14.1667V12.625M2.99951 7.375V5.83333C2.99951 3.99238 4.4919 2.5 6.33284 2.5H7.87451" stroke="white" stroke-width="1.25" stroke-linecap="round"/>
<path d="M18.8332 10L2.1665 10" stroke="white" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;
  if (type === 'check')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" viewBox="0 0 56 56" fill="none">
<path d="M46.6663 14L20.9997 39.6667L9.33301 28" stroke="${_color}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;
  if (type === 'envelope')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
<rect x="2" y="4" width="20" height="16" rx="5" stroke="${_color}" stroke-width="1.5"/>
<path d="M6 9L10.8 12.6C11.5111 13.1333 12.4889 13.1333 13.2 12.6L18 9" stroke="${_color}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;
  if (type === 'phone')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
<path d="M19.0621 20.2183C17.1077 22.1726 12.1028 20.3363 7.88327 16.1167C3.66372 11.8972 1.82739 6.89227 3.7817 4.93795L5.06847 3.65118C5.9568 2.76286 7.42054 2.78634 8.33784 3.70363L10.3309 5.69672C11.2482 6.61401 11.2717 8.07776 10.3834 8.96609L10.107 9.24247C9.62737 9.72209 9.58045 10.4958 10.0261 11.0359C10.456 11.5568 10.9194 12.0756 11.4219 12.5781C11.9244 13.0806 12.4432 13.544 12.9641 13.9739C13.5042 14.4196 14.2779 14.3726 14.7575 13.893L15.0339 13.6166C15.9222 12.7283 17.386 12.7518 18.3033 13.6691L20.2964 15.6622C21.2137 16.5795 21.2371 18.0432 20.3488 18.9315L19.0621 20.2183Z" stroke="${_color}" stroke-width="1.5"/>
</svg>`;
  if (type === 'whatsapp')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="25" height="24" viewBox="0 0 25 24" fill="none">
<path fill-rule="evenodd" clip-rule="evenodd" d="M20.0048 4.90636C18.1334 3.0331 15.6452 2.00095 12.9941 2C7.53156 2 3.08554 6.44555 3.08316 11.9099C3.08221 13.6568 3.53888 15.3618 4.40613 16.8644L3 22L8.25388 20.6219C9.70136 21.4117 11.3313 21.8275 12.9898 21.828H12.9941C12.9936 21.828 12.9945 21.828 12.9941 21.828C18.4561 21.828 22.9026 17.3819 22.9045 11.9176C22.9054 9.2697 21.8757 6.77962 20.0048 4.90636ZM12.9941 20.1543H12.9907C11.5128 20.1538 10.063 19.7566 8.79799 19.0062L8.49718 18.8275L5.37936 19.6454L6.21144 16.6055L6.01566 16.2937C5.19118 14.9822 4.75541 13.4662 4.75636 11.9099C4.75826 7.3684 8.45346 3.6732 12.9974 3.6732C15.1976 3.67415 17.2657 4.5319 18.821 6.08915C20.3764 7.64592 21.2322 9.71592 21.2313 11.9166C21.2294 16.4591 17.5342 20.1543 12.9941 20.1543ZM17.5123 13.9852C17.2647 13.8611 16.0473 13.2624 15.8201 13.1797C15.593 13.097 15.4281 13.0557 15.2632 13.3037C15.0983 13.5518 14.6235 14.1097 14.4791 14.2746C14.3346 14.4399 14.1902 14.4604 13.9426 14.3364C13.695 14.2123 12.8971 13.951 11.951 13.1075C11.2149 12.4507 10.7178 11.64 10.5734 11.392C10.4289 11.1439 10.5582 11.0099 10.6817 10.8868C10.7929 10.7756 10.9293 10.5974 11.0533 10.453C11.1773 10.3085 11.2182 10.2049 11.3009 10.04C11.3836 9.87464 11.3422 9.73018 11.2805 9.60615C11.2187 9.48212 10.7235 8.26322 10.5168 7.76758C10.3158 7.28477 10.1115 7.35035 9.95987 7.34227C9.81541 7.33514 9.65051 7.33371 9.48514 7.33371C9.32024 7.33371 9.05175 7.39549 8.8246 7.64355C8.59745 7.8916 7.95783 8.49084 7.95783 9.70927C7.95783 10.9282 8.84504 12.1057 8.96907 12.2711C9.09309 12.4365 10.7154 14.9375 13.1993 16.0105C13.79 16.2657 14.2515 16.4182 14.6112 16.5323C15.2042 16.7209 15.7441 16.6943 16.1708 16.6306C16.6465 16.5594 17.6359 16.0314 17.8421 15.4531C18.0484 14.8748 18.0484 14.3786 17.9866 14.2755C17.9253 14.171 17.7599 14.1092 17.5123 13.9852Z" fill="url(#paint0_linear_412_16645)"/>
<defs>
<linearGradient id="paint0_linear_412_16645" x1="12.9522" y1="2" x2="12.9522" y2="22" gradientUnits="userSpaceOnUse">
<stop stop-color="#61FEA9"/>
<stop offset="0.45" stop-color="#32DA85"/>
<stop offset="1" stop-color="#07B964"/>
</linearGradient>
</defs>
</svg>`;
  if (type === 'bell-red-circle')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
<path d="M9.85474 1.66669V1.04169H9.85471L9.85474 1.66669ZM14.927 6.73895H15.552V6.73893L14.927 6.73895ZM16.3772 12.404H17.0022V12.4039L16.3772 12.404ZM14.0989 15.07L14.1847 15.6891L14.1847 15.6891L14.0989 15.07ZM9.85474 15.4352L9.85472 16.0602H9.85474V15.4352ZM5.6106 15.07L5.52474 15.6891L5.52475 15.6891L5.6106 15.07ZM3.33325 12.404L2.70825 12.4039V12.404H3.33325ZM4.78247 6.73895L4.15747 6.73893V6.73895H4.78247ZM15.9881 10.9889L15.4514 11.3091L15.9881 10.9889ZM9.85474 1.66669V2.29169C12.3109 2.29169 14.3019 4.28276 14.302 6.73898L14.927 6.73895L15.552 6.73893C15.5519 3.59245 13.0013 1.04169 9.85474 1.04169V1.66669ZM14.927 6.73895H14.302V8.48195H14.927H15.552V6.73895H14.927ZM15.9881 10.9889L15.4514 11.3091C15.6423 11.6291 15.7522 12.0029 15.7522 12.4041L16.3772 12.404L17.0022 12.4039C17.0021 11.771 16.828 11.1768 16.5248 10.6686L15.9881 10.9889ZM16.3772 12.404H15.7522C15.7522 13.4424 15.0128 14.3123 14.013 14.4509L14.0989 15.07L14.1847 15.6891C15.8311 15.4608 17.0022 14.0371 17.0022 12.404H16.3772ZM14.0989 15.07L14.013 14.4509C12.7044 14.6324 11.0979 14.8102 9.85474 14.8102V15.4352V16.0602C11.1885 16.0602 12.8658 15.872 14.1847 15.6891L14.0989 15.07ZM9.85474 15.4352L9.85475 14.8102C8.61143 14.8102 7.0051 14.6324 5.69644 14.4509L5.6106 15.07L5.52475 15.6891C6.84372 15.872 8.52088 16.0602 9.85472 16.0602L9.85474 15.4352ZM5.6106 15.07L5.69645 14.4509C4.697 14.3123 3.95825 13.4427 3.95825 12.404H3.33325H2.70825C2.70825 14.0368 3.87805 15.4607 5.52474 15.6891L5.6106 15.07ZM3.33325 12.404L3.95825 12.4041C3.9583 12.0028 4.06805 11.629 4.25879 11.309L3.72195 10.989L3.1851 10.669C2.88218 11.1771 2.70832 11.7712 2.70825 12.4039L3.33325 12.404ZM4.78247 8.48225H5.40747V6.73895H4.78247H4.15747V8.48225H4.78247ZM4.78247 6.73895L5.40747 6.73898C5.40757 4.28287 7.39865 2.2918 9.85476 2.29169L9.85474 1.66669L9.85471 1.04169C6.70829 1.04183 4.1576 3.5925 4.15747 6.73893L4.78247 6.73895ZM3.72195 10.989L4.25879 11.309C4.47096 10.9531 4.76746 10.5041 4.98751 10.0632C5.21577 9.60591 5.40747 9.07632 5.40747 8.48225H4.78247H4.15747C4.15747 8.80519 4.05369 9.13515 3.86908 9.50502C3.67626 9.89135 3.4425 10.2372 3.1851 10.669L3.72195 10.989ZM14.927 8.48195H14.302C14.302 9.07612 14.4938 9.60579 14.7221 10.0632C14.9423 10.5042 15.2389 10.9531 15.4514 11.3091L15.9881 10.9889L16.5248 10.6686C16.2673 10.237 16.0333 9.89104 15.8405 9.5048C15.6558 9.13494 15.552 8.80495 15.552 8.48195H14.927Z" fill="#55534E"/>
<path d="M11.6667 17.3617C11.2773 17.9475 10.6113 18.3335 9.85516 18.3335C9.09901 18.3335 8.43303 17.9475 8.04357 17.3617" stroke="#55534E" stroke-width="1.25" stroke-linecap="round"/>
<circle cx="14" cy="4" r="4" fill="#D92D20"/>
</svg>`;
  if (type === 'stars')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 60 60" fill="none">
<path d="M30 0L31.6996 10.3183C33.2197 19.5471 40.4529 26.7803 49.6817 28.3004L60 30L49.6817 31.6996C40.4529 33.2197 33.2197 40.4529 31.6996 49.6817L30 60L28.3004 49.6817C26.7803 40.4529 19.5471 33.2197 10.3183 31.6996L0 30L10.3183 28.3004C19.5471 26.7803 26.7803 19.5471 28.3004 10.3183L30 0Z" fill="${_color}"/>
</svg>`;
  if (type === 'search')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
<circle cx="11" cy="10.9999" r="8" stroke="${_color}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M16.5 16.9579L21.5 21.9579" stroke="${_color}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;
  if (type === 'message')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
<path d="M3.77051 21.5605L4.02038 22.2677L4.02045 22.2677L3.77051 21.5605ZM2.23926 20.0293L2.94641 20.2792L2.94644 20.2791L2.23926 20.0293ZM3.16852 17.3984L2.46133 17.1486L3.16852 17.3984ZM3.10227 16.5628L3.76926 16.2198L3.10227 16.5628ZM7.15953 20.7511L6.79585 21.4071L7.15953 20.7511ZM6.29421 20.6685L6.04427 19.9614L6.29421 20.6685ZM12 2V2.75C17.1086 2.75 21.25 6.89137 21.25 12H22H22.75C22.75 6.06294 17.9371 1.25 12 1.25V2ZM22 12H21.25C21.25 17.1086 17.1086 21.25 12 21.25V22V22.75C17.9371 22.75 22.75 17.9371 22.75 12H22ZM12 22V21.25C10.3745 21.25 8.84932 20.8305 7.52321 20.0952L7.15953 20.7511L6.79585 21.4071C8.33835 22.2623 10.1131 22.75 12 22.75V22ZM6.29421 20.6685L6.04427 19.9614L3.52057 20.8534L3.77051 21.5605L4.02045 22.2677L6.54415 21.3756L6.29421 20.6685ZM3.77051 21.5605L3.52063 20.8534C3.16396 20.9794 2.82037 20.6358 2.94641 20.2792L2.23926 20.0293L1.53211 19.7794C0.98596 21.325 2.47479 22.8138 4.02038 22.2677L3.77051 21.5605ZM2.23926 20.0293L2.94644 20.2791L3.8757 17.6481L3.16852 17.3984L2.46133 17.1486L1.53207 19.7795L2.23926 20.0293ZM3.10227 16.5628L3.76926 16.2198C3.11877 14.9548 2.75 13.5216 2.75 12H2H1.25C1.25 13.7669 1.67882 15.4346 2.43528 16.9058L3.10227 16.5628ZM2 12H2.75C2.75 6.89137 6.89137 2.75 12 2.75V2V1.25C6.06294 1.25 1.25 6.06294 1.25 12H2ZM3.16852 17.3984L3.8757 17.6481C4.04742 17.162 3.98834 16.6459 3.76926 16.2198L3.10227 16.5628L2.43528 16.9058C2.48254 16.9977 2.4836 17.0855 2.46133 17.1486L3.16852 17.3984ZM7.15953 20.7511L7.52321 20.0952C7.08754 19.8537 6.55016 19.7826 6.04427 19.9614L6.29421 20.6685L6.54415 21.3756C6.60966 21.3525 6.7015 21.3547 6.79585 21.4071L7.15953 20.7511Z" fill="${_color}"/>
<circle cx="7.05005" cy="12.0498" r="1.25" fill="${_color}"/>
<circle cx="12.05" cy="12.0498" r="1.25" fill="${_color}"/>
<circle cx="17.05" cy="12.0498" r="1.25" fill="${_color}"/>
</svg>`;
  if (type === 'logout')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="25" height="24" viewBox="0 0 25 24" fill="none">
<path d="M17 8.5L19 8.5C21.2091 8.5 23 10.2909 23 12.5L23 17.5C23 19.7091 21.2091 21.5 19 21.5L7 21.5C4.79086 21.5 3 19.7091 3 17.5L3 12.5C3 10.2909 4.79086 8.5 7 8.5L9 8.5" stroke="${_color}" stroke-width="1.5" stroke-linecap="round"/>
<path d="M16 5.5L13.7071 3.20711C13.3166 2.81658 12.6834 2.81658 12.2929 3.20711L10 5.5" stroke="${_color}" stroke-width="1.5" stroke-linecap="round"/>
<path d="M13 3.5L13 15.5" stroke="${_color}" stroke-width="1.5" stroke-linecap="round"/>
</svg>`;
  if (type === 'settings')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="25" height="24" viewBox="0 0 25 24" fill="none">
<circle cx="3" cy="3" r="3" transform="matrix(-1 0 0 1 15.5 9)" stroke="#6C6B6E" stroke-width="1.5"/>
<path d="M12.5005 2L12.5005 1.25H12.5005V2ZM17.0005 4.9375L16.6255 5.58702L16.6255 5.58705L17.0005 4.9375ZM17.0005 19.0625L16.6255 18.413L16.6255 18.413L17.0005 19.0625ZM12.5005 22V22.75H12.5005L12.5005 22ZM8.00049 19.0625L8.3756 18.413L8.37549 18.413L8.00049 19.0625ZM8.00049 4.9375L8.37549 5.58702L8.37556 5.58698L8.00049 4.9375ZM9.41981 3.01535L8.68896 2.84699L9.41981 3.01535ZM3.40771 9.68646L3.88476 9.10774L3.40771 9.68646ZM4.90899 18.5048L5.47824 18.0165L4.90899 18.5048ZM10.0352 21.6935L9.85083 22.4205L10.0352 21.6935ZM9.41971 20.9838L10.1505 20.8153L9.41971 20.9838ZM15.5795 20.9838L14.8487 20.8149L15.5795 20.9838ZM14.9637 21.6935L14.7794 20.9665L14.9637 21.6935ZM20.0899 18.505L19.5208 18.0166L20.0899 18.505ZM21.9419 8.70679L22.6501 8.45987L21.9419 8.70679ZM21.5924 9.68652L22.0695 10.2651L21.5924 9.68652ZM3.40758 14.3127L2.93062 13.7339L3.40758 14.3127ZM20.091 5.49417L19.5218 5.9825L20.091 5.49417ZM4.90896 5.49421L4.33972 5.00588L4.90896 5.49421ZM21.942 15.2921L22.6502 15.539L21.942 15.2921ZM15.5794 3.01539L14.8486 3.18414L15.5794 3.01539ZM12.5005 2L12.5005 2.75C13.2879 2.75003 14.0513 2.84818 14.7794 3.03261L14.9636 2.30557L15.1477 1.57853C14.3001 1.36383 13.413 1.25004 12.5005 1.25L12.5005 2ZM15.5794 3.01539L14.8486 3.18414C15.0738 4.1595 15.6879 5.04568 16.6255 5.58702L17.0005 4.9375L17.3755 4.28798C16.8138 3.96368 16.4459 3.43468 16.3101 2.84665L15.5794 3.01539ZM17.0005 4.9375L16.6255 5.58705C17.4862 6.08386 18.4619 6.1982 19.3559 5.98729L19.1837 5.25733L19.0115 4.52736C18.4728 4.65446 17.8906 4.58534 17.3754 4.28795L17.0005 4.9375ZM20.091 5.49417L19.5218 5.9825C20.2653 6.84927 20.8504 7.85424 21.2337 8.9537L21.9419 8.70679L22.6501 8.45987C22.204 7.18047 21.5237 6.01231 20.6602 5.00583L20.091 5.49417ZM21.5924 9.68652L21.1152 9.1079C20.2833 9.79398 19.7505 10.8345 19.7505 12H20.5005H21.2505C21.2505 11.3017 21.568 10.6788 22.0695 10.2651L21.5924 9.68652ZM20.5005 12H19.7505C19.7505 13.1656 20.2836 14.2055 21.1154 14.8913L21.5925 14.3126L22.0696 13.7339C21.5679 13.3203 21.2505 12.698 21.2505 12H20.5005ZM21.942 15.2921L21.2338 15.0452C20.8504 16.1447 20.2648 17.1496 19.5208 18.0166L20.0899 18.505L20.6591 18.9935C21.5228 17.987 22.2039 16.8189 22.6502 15.539L21.942 15.2921ZM19.1829 18.742L19.3547 18.0119C18.4608 17.8015 17.4857 17.9164 16.6255 18.413L17.0005 19.0625L17.3755 19.712C17.8907 19.4146 18.4726 19.3453 19.011 19.472L19.1829 18.742ZM17.0005 19.0625L16.6255 18.413C15.6881 18.9542 15.0741 19.8398 14.8487 20.8149L15.5795 20.9838L16.3102 21.1527C16.446 20.565 16.8138 20.0363 17.3755 19.712L17.0005 19.0625ZM14.9637 21.6935L14.7794 20.9665C14.0509 21.1513 13.2876 21.25 12.5005 21.25L12.5005 22L12.5005 22.75C13.4135 22.75 14.3006 22.6355 15.1481 22.4205L14.9637 21.6935ZM12.5005 22V21.25C11.7126 21.25 10.9485 21.1514 10.2196 20.9665L10.0352 21.6935L9.85083 22.4205C10.6991 22.6356 11.587 22.75 12.5005 22.75V22ZM9.41971 20.9838L10.1505 20.8153C9.92575 19.8406 9.31315 18.9545 8.3756 18.413L8.00049 19.0625L7.62538 19.712C8.18637 20.036 8.55329 20.5644 8.68889 21.1524L9.41971 20.9838ZM8.00049 19.0625L8.37549 18.413C7.515 17.9162 6.53889 17.8011 5.64442 18.0118L5.81636 18.7418L5.98831 19.4718C6.52717 19.3449 7.10997 19.4144 7.62549 19.712L8.00049 19.0625ZM4.90899 18.5048L5.47824 18.0165C4.73459 17.1496 4.14946 16.1447 3.76619 15.0452L3.05799 15.2921L2.34979 15.539C2.79583 16.8186 3.47634 17.9866 4.33974 18.9931L4.90899 18.5048ZM3.40758 14.3127L3.88454 14.8915C4.71646 14.2059 5.25049 13.166 5.25049 12H4.50049H3.75049C3.75049 12.6977 3.43272 13.3201 2.93062 13.7339L3.40758 14.3127ZM4.50049 12H5.25049C5.25049 10.8341 4.71681 9.7936 3.88476 9.10774L3.40771 9.68646L2.93066 10.2652C3.43269 10.679 3.75049 11.302 3.75049 12H4.50049ZM3.05809 8.70676L3.76628 8.95368C4.1496 7.85426 4.73466 6.8493 5.47821 5.98253L4.90896 5.49421L4.33972 5.00588C3.47634 6.01234 2.79597 7.18048 2.3499 8.45984L3.05809 8.70676ZM5.81633 5.25738L5.64409 5.98733C6.53837 6.19834 7.51458 6.08406 8.37549 5.58702L8.00049 4.9375L7.62549 4.28798C7.11023 4.58546 6.52764 4.65462 5.98857 4.52742L5.81633 5.25738ZM8.00049 4.9375L8.37556 5.58698C9.31353 5.0453 9.92608 4.15867 10.1507 3.18371L9.41981 3.01535L8.68896 2.84699C8.55342 3.43533 8.18647 3.96401 7.62542 4.28802L8.00049 4.9375ZM10.0354 2.30557L10.2195 3.03261C10.9482 2.84807 11.7124 2.75 12.5005 2.75V2V1.25C11.5875 1.25 10.6996 1.36366 9.85123 1.57852L10.0354 2.30557ZM9.41981 3.01535L10.1507 3.18371C10.1661 3.11656 10.1924 3.06922 10.2128 3.04443C10.2303 3.02316 10.2334 3.0291 10.2195 3.03261L10.0354 2.30557L9.85123 1.57852C9.16035 1.7535 8.8034 2.35019 8.68896 2.84699L9.41981 3.01535ZM3.40771 9.68646L3.88476 9.10774C3.82409 9.05772 3.78885 9.00364 3.77472 8.96748C3.76284 8.93708 3.77159 8.93844 3.76628 8.95368L3.05809 8.70676L2.3499 8.45984C2.0845 9.22103 2.49565 9.9066 2.93066 10.2652L3.40771 9.68646ZM5.81636 18.7418L5.64442 18.0118C5.57754 18.0275 5.52358 18.0249 5.49232 18.0176C5.46544 18.0113 5.46914 18.0059 5.47824 18.0165L4.90899 18.5048L4.33974 18.9931C4.80226 19.5323 5.49289 19.5885 5.98831 19.4718L5.81636 18.7418ZM10.0352 21.6935L10.2196 20.9665C10.2334 20.97 10.2302 20.9759 10.2127 20.9546C10.1923 20.9298 10.166 20.8824 10.1505 20.8153L9.41971 20.9838L8.68889 21.1524C8.80343 21.649 9.16032 22.2454 9.85083 22.4205L10.0352 21.6935ZM15.5795 20.9838L14.8487 20.8149C14.8332 20.8822 14.8068 20.9296 14.7863 20.9545C14.7688 20.9759 14.7656 20.97 14.7794 20.9665L14.9637 21.6935L15.1481 22.4205C15.8386 22.2454 16.1955 21.649 16.3102 21.1527L15.5795 20.9838ZM20.0899 18.505L19.5208 18.0166C19.5298 18.006 19.5335 18.0115 19.5067 18.0178C19.4754 18.025 19.4215 18.0277 19.3547 18.0119L19.1829 18.742L19.011 19.472C19.5064 19.5886 20.1967 19.5323 20.6591 18.9935L20.0899 18.505ZM21.9419 8.70679L21.2337 8.9537C21.2284 8.93846 21.2372 8.9371 21.2253 8.96753C21.2111 9.00371 21.1759 9.05784 21.1152 9.1079L21.5924 9.68652L22.0695 10.2651C22.5043 9.90655 22.9155 9.22104 22.6501 8.45987L21.9419 8.70679ZM3.05799 15.2921L3.76619 15.0452C3.77151 15.0605 3.76277 15.0619 3.77463 15.0315C3.78874 14.9954 3.82393 14.9414 3.88454 14.8915L3.40758 14.3127L2.93062 13.7339C2.4955 14.0924 2.08448 14.7779 2.34979 15.539L3.05799 15.2921ZM19.1837 5.25733L19.3559 5.98729C19.4227 5.97154 19.4766 5.97415 19.5078 5.98142C19.5346 5.98767 19.5309 5.99311 19.5218 5.9825L20.091 5.49417L20.6602 5.00583C20.1977 4.46667 19.5071 4.41046 19.0115 4.52736L19.1837 5.25733ZM4.90896 5.49421L5.47821 5.98253C5.46911 5.99314 5.46539 5.9877 5.49221 5.98145C5.52342 5.97418 5.5773 5.97157 5.64409 5.98733L5.81633 5.25738L5.98857 4.52742C5.49299 4.41048 4.80228 4.46667 4.33972 5.00588L4.90896 5.49421ZM21.5925 14.3126L21.1154 14.8913C21.176 14.9413 21.2113 14.9953 21.2254 15.0315C21.2372 15.0618 21.2285 15.0604 21.2338 15.0452L21.942 15.2921L22.6502 15.539C22.9156 14.7779 22.5045 14.0925 22.0696 13.7339L21.5925 14.3126ZM14.9636 2.30557L14.7794 3.03261C14.7656 3.0291 14.7687 3.02318 14.7863 3.04453C14.8067 3.0694 14.8331 3.11685 14.8486 3.18414L15.5794 3.01539L16.3101 2.84665C16.1955 2.35019 15.8386 1.75352 15.1477 1.57853L14.9636 2.30557Z" fill="#6C6B6E"/>
</svg>`
  /*if(type==='plus-white')return `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14" fill="none">
<path d="M7.00008 2.91667V11.0833M2.91675 7.00001H11.0834" stroke="white" stroke-width="1.16667" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;*/
  if (type === 'time-square')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="2" y="2" width="20" height="20" rx="5" stroke="${_color}" stroke-width="1.5"/>
        <path d="M12 7V11.75C12 11.9074 12.0741 12.0556 12.2 12.15L16 15" stroke="${_color}" stroke-width="1.5" stroke-linecap="round"/>
        </svg>`;
  if (type === 'x-close')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
        <path d="M9 3L3 9M3 3L9 9" stroke="${_color}" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`
  if (type === 'x3-dots-vertical')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="10.4" cy="15.6" r="1.4" transform="rotate(-90 10.4 15.6)" fill="${_color}"/>
        <circle cx="10.4" cy="9.9999" r="1.4" transform="rotate(-90 10.4 9.9999)" fill="${_color}"/>
        <circle cx="10.4" cy="4.40005" r="1.4" transform="rotate(-90 10.4 4.40005)" fill="${_color}"/>
        </svg>`;
  if (type === 'download')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
<path d="M5.99992 5.33325L4.66659 5.33325C3.19383 5.33325 1.99992 6.52716 1.99992 7.99992L1.99992 11.3333C1.99992 12.806 3.19382 13.9999 4.66658 13.9999L12.6666 13.9999C14.1393 13.9999 15.3333 12.806 15.3333 11.3333L15.3333 7.99992C15.3333 6.52716 14.1393 5.33325 12.6666 5.33325L11.3333 5.33325" stroke="${_color}" stroke-linecap="round"/>
<path d="M6.6665 8.66675L8.1951 10.1953C8.45545 10.4557 8.87756 10.4557 9.13791 10.1953L10.6665 8.66675" stroke="${_color}" stroke-linecap="round"/>
<path d="M8.6665 10L8.6665 2" stroke="${_color}" stroke-linecap="round"/>
</svg>`;
  if (type === 'edit')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
<path d="M9.0089 2.53663C9.72422 1.82049 10.8848 1.82013 11.6007 2.53566L13.2618 4.19777C13.9716 4.90763 13.9791 6.057 13.2784 6.77589L7.12218 13.0913C6.65197 13.5734 6.00728 13.8452 5.3341 13.8452H3.49914C2.64661 13.845 1.9655 13.1342 2.00109 12.2817L2.08019 10.4087C2.10663 9.78298 2.36642 9.18968 2.80871 8.74659L9.0089 2.53663ZM13.6769 12.7964C13.9526 12.7966 14.1758 13.0204 14.1759 13.2964C14.1759 13.5725 13.9527 13.7962 13.6769 13.7964H9.59484L9.49425 13.7866C9.26665 13.7399 9.09484 13.538 9.09484 13.2964C9.09493 13.0548 9.26667 12.8529 9.49425 12.8062L9.59484 12.7964H13.6769ZM3.51574 9.45362C3.25036 9.71953 3.09403 10.0762 3.07824 10.4517L3.00011 12.3247C2.9886 12.6086 3.21521 12.8461 3.49914 12.8462L5.3341 12.8452C5.73823 12.8452 6.12515 12.6816 6.40734 12.3921L10.7618 7.92335L7.89953 5.06105L3.51574 9.45362ZM10.8937 3.24366C10.5683 2.91871 10.041 2.91836 9.71593 3.24366L8.60656 4.35402L11.4601 7.20753L12.5626 6.07667C12.8811 5.7499 12.8784 5.22745 12.5558 4.9048L10.8937 3.24366Z" fill="${_color}"/>
</svg>`;
  if (type === 'copy')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
<path d="M5 2H9.73333C11.2268 2 11.9735 2 12.544 2.29065C13.0457 2.54631 13.4537 2.95426 13.7094 3.45603C14 4.02646 14 4.77319 14 6.26667V11M4.13333 14H9.53333C10.2801 14 10.6534 14 10.9387 13.8547C11.1895 13.7268 11.3935 13.5229 11.5213 13.272C11.6667 12.9868 11.6667 12.6134 11.6667 11.8667V6.46667C11.6667 5.71993 11.6667 5.34656 11.5213 5.06135C11.3935 4.81046 11.1895 4.60649 10.9387 4.47866C10.6534 4.33333 10.2801 4.33333 9.53333 4.33333H4.13333C3.3866 4.33333 3.01323 4.33333 2.72801 4.47866C2.47713 4.60649 2.27316 4.81046 2.14532 5.06135C2 5.34656 2 5.71993 2 6.46667V11.8667C2 12.6134 2 12.9868 2.14532 13.272C2.27316 13.5229 2.47713 13.7268 2.72801 13.8547C3.01323 14 3.3866 14 4.13333 14Z" stroke="${_color}" stroke-width="1.06667" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;
  if (type === 'star')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
<path d="M7.31463 1.80573C7.62556 1.28907 8.3746 1.28907 8.68553 1.80573L10.2392 4.38733C10.3509 4.57294 10.5331 4.70531 10.7441 4.75419L13.6794 5.43402C14.2669 5.57008 14.4984 6.28245 14.1031 6.73782L12.1279 9.01317C11.9859 9.17676 11.9163 9.39095 11.9351 9.60676L12.1956 12.6085C12.2477 13.2093 11.6417 13.6495 11.0865 13.4143L8.31215 12.239C8.11269 12.1545 7.88748 12.1545 7.68801 12.239L4.91367 13.4143C4.35844 13.6495 3.75246 13.2093 3.80459 12.6085L4.06511 9.60677C4.08384 9.39095 4.01424 9.17676 3.87223 9.01317L1.89708 6.73782C1.5018 6.28245 1.73326 5.57008 2.32071 5.43402L5.25606 4.75419C5.4671 4.70531 5.6493 4.57294 5.761 4.38733L7.31463 1.80573Z" stroke="${_color}"/>
</svg>`;
  if (type === 'printer')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
<g clip-path="url(#clip0_461_5174)">
<path d="M3.99992 5.99992V1.33325H11.9999V5.99992M3.99992 11.9999H2.66659C2.31296 11.9999 1.97382 11.8594 1.72378 11.6094C1.47373 11.3593 1.33325 11.0202 1.33325 10.6666V7.33325C1.33325 6.97963 1.47373 6.64049 1.72378 6.39044C1.97382 6.14039 2.31296 5.99992 2.66659 5.99992H7.99992H13.3333C13.6869 5.99992 14.026 6.14039 14.2761 6.39044C14.5261 6.64049 14.6666 6.97963 14.6666 7.33325V10.6666C14.6666 11.0202 14.5261 11.3593 14.2761 11.6094C14.026 11.8594 13.6869 11.9999 13.3333 11.9999H11.9999M3.99992 9.33325H11.9999V14.6666H3.99992V9.33325Z" stroke="${_color}" stroke-linecap="round" stroke-linejoin="round"/>
</g>
<defs>
<clipPath id="clip0_461_5174">
<rect width="16" height="16" fill="white"/>
</clipPath>
</defs>
</svg>`;
  if (type === 'logout-light')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 25 25" fill="none">
<path d="M16 8.5L18 8.5C20.2091 8.5 22 10.2909 22 12.5L22 17.5C22 19.7091 20.2091 21.5 18 21.5L6 21.5C3.79086 21.5 2 19.7091 2 17.5L2 12.5C2 10.2909 3.79086 8.5 6 8.5L8 8.5" stroke="white" stroke-width="1.5" stroke-linecap="round"/>
<path d="M15 5.5L12.7071 3.20711C12.3166 2.81658 11.6834 2.81658 11.2929 3.20711L9 5.5" stroke="white" stroke-width="1.5" stroke-linecap="round"/>
<path d="M12 3.5L12 15.5" stroke="white" stroke-width="1.5" stroke-linecap="round"/>
</svg>`;
  if (type === 'trash')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="25" viewBox="0 0 24 25" fill="none">
<path d="M5.05063 9.23418C4.20573 8.10763 5.00954 6.5 6.41772 6.5H17.5823C18.9905 6.5 19.7943 8.10763 18.9494 9.23418V9.23418C18.3331 10.0558 18 11.0552 18 12.0823V18.5C18 20.7091 16.2091 22.5 14 22.5H10C7.79086 22.5 6 20.7091 6 18.5V12.0823C6 11.0552 5.66688 10.0558 5.05063 9.23418V9.23418Z" stroke="${_color}" stroke-width="1.5"/>
<path d="M14 17.5L14 11.5" stroke="${_color}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M10 17.5L10 11.5" stroke="${_color}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M16 6.5L15.4558 4.86754C15.1836 4.05086 14.4193 3.5 13.5585 3.5H10.4415C9.58066 3.5 8.81638 4.05086 8.54415 4.86754L8 6.5" stroke="${_color}" stroke-width="1.5" stroke-linecap="round"/>
</svg>`;
  if (type === 'trash-light')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
<path d="M4.20886 7.27848C3.50477 6.3397 4.17462 5 5.3481 5H14.6519C15.8254 5 16.4952 6.3397 15.7911 7.27848V7.27848C15.2776 7.9632 15 8.796 15 9.6519V15C15 16.8409 13.5076 18.3333 11.6667 18.3333H8.33333C6.49238 18.3333 5 16.8409 5 15V9.6519C5 8.796 4.7224 7.9632 4.20886 7.27848V7.27848Z" stroke="white" stroke-width="1.25"/>
<path d="M11.6665 14.1667L11.6665 9.16675" stroke="white" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M8.3335 14.1667L8.3335 9.16675" stroke="white" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M13.3334 5L12.88 3.63962C12.6531 2.95905 12.0162 2.5 11.2988 2.5H8.70135C7.98396 2.5 7.34706 2.95905 7.12021 3.63962L6.66675 5" stroke="white" stroke-width="1.25" stroke-linecap="round"/>
</svg>`;
  /*if(type==='plus-dark')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
<path d="M10.0001 4.16675V15.8334M4.16675 10.0001H15.8334" stroke="#55534E" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;*/
  if (type === 'plus')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
<path d="M10.0001 4.16675V15.8334M4.16675 10.0001H15.8334" stroke="${_color}" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;
  if (type === 'icon-robot')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="18" viewBox="0 0 22 18" fill="none">
<path d="M11.0183 0.342773C13.6539 0.342773 15.777 2.4659 15.777 5.10151V6.3095C14.203 6.12647 12.5923 6.05326 11.0183 6.05326C9.44426 6.05326 7.83361 6.12647 6.25957 6.3095V5.10151C6.25957 2.50251 8.3827 0.342773 11.0183 0.342773ZM19.6572 14.2529L20.1331 10.0799C21.1947 10.2629 22 11.1414 22 12.1298C22 13.3012 20.9384 14.2529 19.6572 14.2529ZM2.34276 14.2529C1.06156 14.2529 0 13.3012 0 12.1298C0 11.1048 0.805325 10.2629 1.86689 10.0799L2.34276 14.2529ZM18.01 7.33445C15.594 7.07821 13.2879 6.9684 11.0549 6.9684C8.82196 6.9684 6.4792 7.07821 4.09983 7.33445C3.29451 7.40767 2.70882 8.13978 2.81864 8.9085L3.55075 16.01C3.62396 16.6689 4.13644 17.218 4.83195 17.2912C6.88186 17.5474 8.96839 17.6572 11.0915 17.6572C13.2146 17.6572 15.3012 17.5474 17.3511 17.2912C18.01 17.218 18.5591 16.6689 18.6323 16.01L19.3644 8.9085C19.3644 8.10317 18.8153 7.40767 18.01 7.33445ZM6.99168 13.7771C6.40599 13.7771 5.96672 13.1914 5.96672 12.4226C5.96672 11.6539 6.4426 11.0682 6.99168 11.0682C7.54077 11.0682 8.01664 11.6539 8.01664 12.4226C8.01664 13.1914 7.57737 13.7771 6.99168 13.7771ZM13.1048 15.2779C13.1048 15.3511 13.0682 15.4243 13.0316 15.4609C12.995 15.4975 12.9218 15.5341 12.8486 15.5341H9.22463C9.15141 15.5341 9.0782 15.4975 9.0416 15.4609C9.00499 15.4243 8.96839 15.3511 8.96839 15.2779V14.619C8.96839 14.4726 9.0782 14.3627 9.22463 14.3627H9.29784C9.44426 14.3627 9.55408 14.4726 9.55408 14.619V14.9484H12.5191V14.619C12.5191 14.4726 12.629 14.3627 12.7754 14.3627H12.8486C12.995 14.3627 13.1048 14.4726 13.1048 14.619V15.2779ZM15.0449 13.7771C14.4592 13.7771 14.02 13.1914 14.02 12.4226C14.02 11.6539 14.4958 11.0682 15.0449 11.0682C15.594 11.0682 16.0699 11.6539 16.0699 12.4226C16.0699 13.1914 15.6306 13.7771 15.0449 13.7771Z" fill="black"/>
</svg>`;
  if (type === 'document-add')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="21" height="20" viewBox="0 0 21 20" fill="none">
<path d="M16.5001 9.99984V7.26992C16.5001 6.88003 16.3634 6.50247 16.1138 6.20295L12.8332 2.2662C12.5165 1.88621 12.0474 1.6665 11.5528 1.6665H9.83341H6.50008C4.65913 1.6665 3.16675 3.15889 3.16675 4.99984V14.9998C3.16675 16.8408 4.65913 18.3332 6.50008 18.3332H10.6667" stroke="#171717" stroke-width="1.25" stroke-linecap="round"/>
<path d="M14 15.833H19" stroke="#171717" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M16.5 13.333L16.5 18.333" stroke="#171717" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M12.3335 2.08301V4.99967C12.3335 5.92015 13.0797 6.66634 14.0002 6.66634H16.0835" stroke="#171717" stroke-width="1.25" stroke-linecap="round"/>
</svg>`;
  if (type === 'burger')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
<path d="M16.6667 5L3.33335 5" stroke="#55534E" stroke-width="1.25" stroke-linecap="round"/>
<path d="M16.6667 10H3.33335" stroke="#55534E" stroke-width="1.25" stroke-linecap="round"/>
<path d="M16.6667 15H3.33335" stroke="#55534E" stroke-width="1.25" stroke-linecap="round"/>
</svg>`;
  if (type === 'archive')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
<path d="M13.3334 5.33333V12.6667C13.3334 13.403 12.7364 14 12 14H4.00004C3.26366 14 2.66671 13.403 2.66671 12.6667V5.33333M6.66671 8H9.33337M1.33337 2H14.6667V5.33333H1.33337V2Z" stroke="${_color}" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;
  if (type === 'arrow-narrow-up')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
<path d="M9 14.9999V2.99988M9 2.99988L4.5 7.49988M9 2.99988L13.5 7.49988" stroke="${_color}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;
  if (type === 'paperclip')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
<path d="M17.1426 11.9999L11.7141 17.4285C10.2939 18.8486 7.99138 18.8486 6.57122 17.4284V17.4284C5.15106 16.0083 5.15106 13.7058 6.57122 12.2856L13.1426 5.71416C14.0894 4.76739 15.6244 4.76739 16.5712 5.71416V5.71416C17.518 6.66094 17.518 8.19596 16.5712 9.14273L9.91816 15.7958C9.44477 16.2692 8.67726 16.2692 8.20387 15.7958V15.7958C7.73049 15.3224 7.73049 14.5549 8.20387 14.0815L13.7141 8.57131" stroke="${_color}" stroke-width="1.21218" stroke-linecap="round"/>
</svg>`;
  if (type === 'microphone')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
<rect x="8.79962" y="3.99988" width="6.4" height="10.4" rx="3.2" stroke="${_color}" stroke-width="1.2"/>
<path d="M18.3996 11.6C18.3996 15.1346 15.5342 18 11.9996 18C8.46499 18 5.59961 15.1346 5.59961 11.6" stroke="${_color}" stroke-width="1.2" stroke-linecap="round"/>
<path d="M11.9996 19.9999V18.3999" stroke="${_color}" stroke-width="1.2" stroke-linecap="round"/>
</svg>`
  if (type === 'chevron')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="21" height="20" viewBox="0 0 21 20" fill="none">
<path d="M15.6137 8.05108C15.6145 8.30323 15.5011 8.54222 15.3053 8.70108L10.3053 12.7261C9.99782 12.9788 9.55449 12.9788 9.24699 12.7261L4.24699 8.55941C3.8926 8.26486 3.8441 7.73879 4.13865 7.38441C4.4332 7.03003 4.95927 6.98152 5.31365 7.27608L9.78032 11.0011L14.247 7.40108C14.4968 7.193 14.8447 7.14916 15.1383 7.28879C15.4319 7.42841 15.6175 7.72601 15.6137 8.05108Z" fill="${_color}"/>
</svg>`;
  if (type === 'refresh')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
<path d="M15.3397 9.66982C15.1314 11.6272 14.0223 13.4615 12.187 14.5211C9.13793 16.2815 5.23904 15.2368 3.47864 12.1877L3.29114 11.8629M2.6596 8.33028C2.86795 6.37286 3.97704 4.53857 5.81228 3.47899C8.8614 1.71859 12.7603 2.76329 14.5207 5.8124L14.7082 6.13716M2.61987 13.5496L3.16891 11.5005L5.21795 12.0496M12.7818 5.95054L14.8308 6.49957L15.3799 4.45054" stroke="${_color}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;
  if (type === 'like')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
<path d="M5.83329 18.3333V9.16663M1.66663 10.8333V16.6666C1.66663 17.5871 2.41282 18.3333 3.33329 18.3333H14.5218C15.7558 18.3333 16.8051 17.433 16.9928 16.2134L17.8902 10.3801C18.1232 8.86571 16.9515 7.49996 15.4193 7.49996H12.5C12.0397 7.49996 11.6666 7.12686 11.6666 6.66663V3.72149C11.6666 2.58662 10.7466 1.66663 9.61176 1.66663C9.34107 1.66663 9.09578 1.82604 8.98584 2.0734L6.05324 8.67174C5.91949 8.97268 5.62106 9.16663 5.29173 9.16663H3.33329C2.41282 9.16663 1.66663 9.91282 1.66663 10.8333Z" stroke="${_color}" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;
  if (type === 'edit-2')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
<path fill-rule="evenodd" clip-rule="evenodd" d="M16.6982 2.26677C15.8944 1.46623 14.5915 1.46672 13.7882 2.26787L7.57533 8.46531C7.07842 8.96089 6.78628 9.62431 6.75671 10.3243L6.66827 12.4182C6.628 13.3717 7.39272 14.1666 8.35029 14.1666L10.4104 14.1667C11.1667 14.1667 11.8911 13.8625 12.4192 13.3229L18.5821 7.00672C19.3688 6.20288 19.3605 4.91796 18.5635 4.12425L16.6982 2.26677ZM14.5821 3.0585C14.9473 2.69435 15.5395 2.69412 15.9049 3.05801L17.7702 4.91548C18.1324 5.27626 18.1362 5.86032 17.7786 6.2257L16.5409 7.49033L13.3372 4.30009L14.5821 3.0585ZM12.5439 5.09132L8.36928 9.25595C8.07114 9.5533 7.89585 9.95135 7.87811 10.3713L7.78967 12.4652C7.77624 12.7831 8.03115 13.048 8.35034 13.048L10.4104 13.0481C10.8643 13.0482 11.2989 12.8656 11.6157 12.5418L15.7571 8.29111L12.5439 5.09132Z" fill="${_color}"/>
<path d="M17.5 10.8334V14.1667C17.5 16.4679 15.6345 18.3334 13.3333 18.3334H6.66667C4.36548 18.3334 2.5 16.4679 2.5 14.1667V7.50004C2.5 5.19885 4.36548 3.33337 6.66667 3.33337H10" stroke="${_color}" stroke-width="1.25" stroke-linecap="round"/>
</svg>`;
  if (type === 'folder-not-active')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="25" height="24" viewBox="0 0 25 24" fill="none">
<path d="M11.5 4H17C19.4853 4 21.5 6.01472 21.5 8.5M12.6027 5.24371L11.8973 4.25629C11.3342 3.4679 10.425 3 9.45615 3H7.5C4.73858 3 2.5 5.23858 2.5 8V16C2.5 18.7614 4.73858 21 7.5 21H17.5C20.2614 21 22.5 18.7614 22.5 16V11.5C22.5 8.73858 20.2614 6.5 17.5 6.5H15.0439C14.075 6.5 13.1658 6.0321 12.6027 5.24371Z" stroke="${_color}" stroke-width="1.5"/>
<path d="M12.5 16.5H18.5" stroke="${_color}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;
  if (type === 'logout-active')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="25" height="24" viewBox="0 0 25 24" fill="none">
<path d="M3 12.3359C3 10.1268 4.79086 8.33594 7 8.33594L12.25 8.33594L12.25 15.3359C12.25 15.7502 12.5858 16.0859 13 16.0859C13.4142 16.0859 13.75 15.7502 13.75 15.3359L13.75 8.33594L19 8.33594C21.2091 8.33594 23 10.1268 23 12.3359L23 17.3359C23 19.5451 21.2091 21.3359 19 21.3359L7 21.3359C4.79086 21.3359 3 19.5451 3 17.3359L3 12.3359ZM9.46973 5.86621C9.17683 5.57332 9.17683 5.09856 9.46973 4.80566L11.7627 2.51269C12.4461 1.82938 13.5539 1.82938 14.2373 2.51269L16.5303 4.80566C16.8232 5.09856 16.8232 5.57332 16.5303 5.86621C16.2374 6.1591 15.7626 6.1591 15.4697 5.86621L13.75 4.14648L13.75 8.33594L12.25 8.33594L12.25 4.14648L10.5303 5.86621L10.4736 5.91797C10.1791 6.15828 9.74433 6.14081 9.46973 5.86621Z" fill="${_color}"/>
</svg>`;
  if (type === 'folder-active')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="25" height="24" viewBox="0 0 25 24" fill="none">
<path fill-rule="evenodd" clip-rule="evenodd" d="M7.5 3.75C5.15279 3.75 3.25 5.65279 3.25 8V16C3.25 18.3472 5.15279 20.25 7.5 20.25H17.5C19.8472 20.25 21.75 18.3472 21.75 16V11.5C21.75 9.15279 19.8472 7.25 17.5 7.25H15.0439C13.8328 7.25 12.6963 6.66513 11.9924 5.67964C11.1447 4.4929 10.5646 3.75 9.45615 3.75H7.5ZM12.5 15.75C12.0858 15.75 11.75 16.0858 11.75 16.5C11.75 16.9142 12.0858 17.25 12.5 17.25H18.5C18.9142 17.25 19.25 16.9142 19.25 16.5C19.25 16.0858 18.9142 15.75 18.5 15.75H12.5Z" fill="${_color}"/>
<path d="M11.5 5.01102V8.5H20.5104C19.7409 7.72784 18.6762 7.25 17.5 7.25H15.0439C13.8328 7.25 12.6963 6.66513 11.9924 5.67964C11.8193 5.43743 11.6575 5.21371 11.5 5.01102Z" fill="${_color}"/>
<path d="M12.618 4C12.81 4.24233 12.9836 4.48605 13.1459 4.7137L13.213 4.80779C13.6353 5.39908 14.3172 5.75 15.0439 5.75H17.5C18.9597 5.75 20.2924 6.29393 21.3064 7.19017C20.7455 5.34376 19.0297 4 17 4H12.618Z" fill="${_color}"/>
</svg>`;
  if (type === "danger")
    return `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14" fill="none">
<path d="M1.16699 10.4569C1.16699 10.1026 1.25729 9.75414 1.42935 9.44443L5.0378 2.94922C5.35765 2.37348 5.9142 1.96723 6.56003 1.83806V1.83806C6.85068 1.77993 7.14997 1.77993 7.44062 1.83806V1.83806C8.08646 1.96723 8.643 2.37348 8.96286 2.94922L12.5713 9.44443C12.7434 9.75414 12.8337 10.1026 12.8337 10.4569V10.4569C12.8337 11.6083 11.9003 12.5417 10.7489 12.5417H3.25177C2.10038 12.5417 1.16699 11.6083 1.16699 10.4569V10.4569Z" stroke="${_color}" stroke-width="1.2"/>
<path d="M7.00049 5.25004L7.00049 7.58337" stroke="${_color}" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M7.00049 9.33333L7.00049 9.625" stroke="${_color}" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  if (type === 'settings-active')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="25" height="24" viewBox="0 0 25 24" fill="none">
<path d="M12.5005 1.25C13.4121 1.25004 14.2982 1.36383 15.145 1.57812C15.8361 1.75302 16.1932 2.34957 16.3081 2.8457C16.4441 3.43348 16.8131 3.9634 17.3755 4.28809C17.8925 4.58645 18.4771 4.65639 19.0161 4.5293C19.5116 4.41254 20.2036 4.46852 20.6665 5.00879C21.5273 6.01342 22.2063 7.17979 22.6519 8.45605C22.9176 9.2179 22.5059 9.9042 22.0708 10.2627C21.5685 10.6766 21.2505 11.3006 21.2505 12C21.2505 12.6994 21.5685 13.3234 22.0708 13.7373C22.5059 14.0958 22.9176 14.7821 22.6519 15.5439C22.2063 16.8201 21.5272 17.9866 20.6665 18.9912C20.2035 19.5315 19.5116 19.5866 19.0161 19.4697C18.477 19.3426 17.8925 19.4135 17.3755 19.7119C16.8131 20.0366 16.4441 20.5664 16.3081 21.1543C16.1933 21.6504 15.836 22.2469 15.145 22.4219C14.2983 22.6361 13.412 22.75 12.5005 22.75C11.5888 22.75 10.7019 22.6362 9.85499 22.4219C9.1641 22.2469 8.80674 21.6504 8.6919 21.1543C8.55597 20.5666 8.1877 20.0367 7.62549 19.7119C7.10838 19.4134 6.5231 19.3425 5.98389 19.4697C5.48837 19.5866 4.79653 19.5315 4.3335 18.9912C3.47277 17.9866 2.79367 16.8201 2.34815 15.5439C2.0824 14.7821 2.49412 14.0958 2.92921 13.7373C3.43152 13.3234 3.75049 12.6994 3.75049 12C3.75049 11.3006 3.43152 10.6766 2.92921 10.2627C2.49412 9.9042 2.08241 9.21787 2.34815 8.45605C2.79369 7.17981 3.47271 6.01341 4.3335 5.00879C4.79642 4.46855 5.48838 4.41256 5.98389 4.5293C6.52306 4.65644 7.10842 4.58662 7.62549 4.28809C8.18772 3.96338 8.55592 3.43339 8.6919 2.8457C8.80675 2.3496 9.16406 1.75309 9.85499 1.57812C10.7019 1.36383 11.5888 1.25 12.5005 1.25ZM12.5005 9C10.8436 9 9.50049 10.3431 9.50049 12C9.50049 13.6569 10.8436 15 12.5005 15C14.1571 14.9997 15.5005 13.6567 15.5005 12C15.5005 10.3433 14.1571 9.00026 12.5005 9Z" fill="${_color}"/>
</svg>`;
  if (type === 'arrow-plan')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 22 22" fill="none">
<path d="M8.25 17.4166L13.1364 11.7158C13.4895 11.3039 13.4895 10.696 13.1364 10.2841L8.25 4.58329" stroke="${_color}" stroke-width="1.375" stroke-linecap="round"/>
</svg>`;
  if (type === 'key') return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
<rect x="2" y="2" width="20" height="20" rx="5" stroke="${_color}" stroke-width="1.5"/>
<path d="M17.5 12.5L10.5 12.5" stroke="${_color}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M17.5 10.5L17.5 12.5" stroke="${_color}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M15 10.5L15 12.5" stroke="${_color}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="2" cy="2" r="2" transform="matrix(-1 0 0 1 10.5 10.5)" stroke="${_color}" stroke-width="1.5"/>
</svg>`;
  if (type === 'bell')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
<path d="M11.8242 2V1.25H11.8242L11.8242 2ZM17.9111 8.08691H18.6611V8.08691L17.9111 8.08691ZM19.6514 14.8848H20.4014V14.8847L19.6514 14.8848ZM16.918 18.083L17.021 18.8259L17.021 18.8259L16.918 18.083ZM11.8252 18.5225L11.8252 19.2725H11.8252V18.5225ZM6.73242 18.083L6.62941 18.8259L6.62941 18.8259L6.73242 18.083ZM3.99902 14.8848L3.24902 14.8847V14.8848H3.99902ZM5.7373 8.08691L4.9873 8.08691V8.08691H5.7373ZM11.8242 2V2.75C14.7717 2.75 17.1611 5.13942 17.1611 8.08692L17.9111 8.08691L18.6611 8.08691C18.6611 4.311 15.6002 1.25 11.8242 1.25V2ZM17.9111 8.08691H17.1611V10.1773H17.9111H18.6611V8.08691H17.9111ZM19.1847 13.1864L18.5405 13.5705C18.7695 13.9545 18.9013 14.4032 18.9014 14.8849L19.6514 14.8848L20.4014 14.8847C20.4013 14.1252 20.1925 13.4121 19.8288 12.8022L19.1847 13.1864ZM19.6514 14.8848H18.9014C18.9014 16.1307 18.0148 17.1737 16.815 17.3401L16.918 18.083L17.021 18.8259C18.9966 18.552 20.4014 16.8446 20.4014 14.8848H19.6514ZM16.918 18.083L16.815 17.3401C15.2441 17.5579 13.3169 17.7725 11.8252 17.7725V18.5225V19.2725C13.426 19.2725 15.4386 19.0453 17.021 18.8259L16.918 18.083ZM11.8252 18.5225L11.8252 17.7725C10.3335 17.7725 8.40632 17.5579 6.83543 17.3401L6.73242 18.083L6.62941 18.8259C8.21175 19.0453 10.2244 19.2725 11.8252 19.2725L11.8252 18.5225ZM6.73242 18.083L6.83543 17.3401C5.63562 17.1737 4.74902 16.1307 4.74902 14.8848H3.99902H3.24902C3.24902 16.8446 4.6538 18.552 6.62941 18.8259L6.73242 18.083ZM3.99902 14.8848L4.74902 14.8849C4.74908 14.4035 4.88075 13.955 5.10959 13.571L4.46534 13.187L3.82109 12.803C3.4577 13.4127 3.24911 14.1256 3.24902 14.8847L3.99902 14.8848ZM5.7373 10.1797H6.4873V8.08691H5.7373H4.9873V10.1797H5.7373ZM5.7373 8.08691L6.4873 8.08692C6.48733 5.13961 8.87689 2.7502 11.8243 2.75L11.8242 2L11.8242 1.25C8.04853 1.25026 4.98734 4.3111 4.9873 8.08691L5.7373 8.08691ZM4.46534 13.187L5.10959 13.571C5.3641 13.144 5.7197 12.6053 5.98363 12.0764C6.2574 11.5277 6.4873 10.8923 6.4873 10.1797H5.7373H4.9873C4.9873 10.5671 4.86284 10.9629 4.64144 11.4067C4.4102 11.8701 4.12982 12.2851 3.82109 12.803L4.46534 13.187ZM17.9111 10.1773H17.1611C17.1611 10.8904 17.3913 11.5262 17.6655 12.0751C17.9297 12.6044 18.2858 13.1433 18.5405 13.5705L19.1847 13.1864L19.8288 12.8022C19.5197 12.2839 19.239 11.8688 19.0075 11.405C18.7858 10.961 18.6611 10.565 18.6611 10.1773H17.9111Z" fill="${_color}"/>
<path d="M13.9985 20.834C13.5312 21.5369 12.732 22.0002 11.8246 22.0002C10.9172 22.0002 10.1181 21.5369 9.65072 20.834" stroke="${_color}" stroke-width="1.5" stroke-linecap="round"/>
</svg>`;
  if (type === 'clean')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
<g clip-path="url(#clip0_461_6688)">
<path d="M15 15H19.5V13.5H15V15Z" fill="${_color}"/>
<path d="M18 21H22.5V19.5H18V21Z" fill="${_color}"/>
<path d="M16.5 18H21V16.5H16.5V18Z" fill="${_color}"/>
<path d="M12.7519 15C12.7465 14.3671 12.5777 13.7464 12.2617 13.1981C11.9458 12.6497 11.4934 12.1923 10.9486 11.8703L16.4997 2.25L15.2015 1.5L9.51968 11.3445C8.82223 11.1886 8.09683 11.2101 7.40983 11.4071C6.72284 11.604 6.09619 11.97 5.58721 12.4717C2.77951 15.18 2.99693 21.5116 3.00721 21.78C3.01496 21.9737 3.09739 22.1568 3.23721 22.291C3.37703 22.4253 3.56339 22.5002 3.75721 22.5H15.0006C15.158 22.5 15.3114 22.4505 15.4391 22.3584C15.5668 22.2664 15.6623 22.1365 15.7121 21.9872C15.7619 21.8378 15.7634 21.6766 15.7165 21.5264C15.6696 21.3761 15.5765 21.2444 15.4506 21.15C12.7958 19.1579 12.7519 15.0403 12.7519 15ZM8.94721 12.7478C9.54749 12.7544 10.1221 12.9922 10.5516 13.4116C10.981 13.8311 11.2321 14.4 11.2528 15C11.2528 15.0286 11.2542 15.156 11.2654 15.3516L6.84083 13.3839C7.13226 13.1436 7.46855 12.9636 7.83016 12.8544C8.19177 12.7452 8.57148 12.709 8.94721 12.7478ZM11.5868 21C10.9874 20.3895 10.6055 19.5989 10.4997 18.75H8.99971C9.05349 19.5482 9.30293 20.321 9.72601 21H8.05853C7.75007 20.0267 7.56239 19.0191 7.49971 18H5.99971C6.04813 19.0161 6.21557 20.0229 6.49861 21H4.49971C4.52296 19.6227 4.71721 16.5809 5.85173 14.5855L11.5015 17.098C11.7732 18.5074 12.3522 19.8397 13.1973 21H11.5868Z" fill="${_color}"/>
</g>
<defs>
<clipPath id="clip0_461_6688">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>
</svg>`;
  if (type === 'coins')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
<path d="M19 6.5C19 7.88071 15.866 9 12 9C8.13401 9 5 7.88071 5 6.5M19 6.5C19 5.11929 15.866 4 12 4C8.13401 4 5 5.11929 5 6.5M19 6.5V18.5C19 19.8807 15.866 21 12 21C8.13401 21 5 19.8807 5 18.5V6.5M19 10.5C19 11.8807 15.866 13 12 13C8.13401 13 5 11.8807 5 10.5M19 14.5C19 15.8807 15.866 17 12 17C8.13401 17 5 15.8807 5 14.5" stroke="${_color}" stroke-width="1.5"/>
</svg>`;
  if (type === "save")
    return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
<path d="M3.5 6.9C3.5 5.02223 5.02223 3.5 6.9 3.5H12H14.3438C15.0201 3.5 15.6687 3.76866 16.1469 4.24688L19.7531 7.85312C20.2313 8.33134 20.5 8.97994 20.5 9.65624V12V17.1C20.5 18.9778 18.9778 20.5 17.1 20.5H6.9C5.02223 20.5 3.5 18.9778 3.5 17.1V6.9Z" stroke="${_color}" stroke-width="1.275"/>
<path d="M6.90039 14.5501C6.90039 13.6112 7.66151 12.8501 8.60039 12.8501H15.4004C16.3393 12.8501 17.1004 13.6112 17.1004 14.5501V20.5001H6.90039V14.5501Z" stroke="${_color}" stroke-width="1.275"/>
<path d="M8.59961 3.5V6.9C8.59961 7.36944 8.98017 7.75 9.44961 7.75H14.5496C15.0191 7.75 15.3996 7.36944 15.3996 6.9V3.5" stroke="${_color}" stroke-width="1.275"/>
</svg>`;
  if (type === 'user')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
<circle cx="4" cy="4" r="4" transform="matrix(-1 0 0 1 16 3)" stroke="${_color}" stroke-width="1.5"/>
<path d="M5 16.9347C5 16.0743 5.54085 15.3068 6.35109 15.0175V15.0175C10.004 13.7128 13.996 13.7128 17.6489 15.0175V15.0175C18.4591 15.3068 19 16.0743 19 16.9347V18.2502C19 19.4376 17.9483 20.3498 16.7728 20.1818L15.8184 20.0455C13.2856 19.6837 10.7144 19.6837 8.18162 20.0455L7.22721 20.1818C6.0517 20.3498 5 19.4376 5 18.2502V16.9347Z" stroke="${_color}" stroke-width="1.5"/>
</svg>`;
  if (type === 'pencil-ai')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
<path d="M16.1042 4.2544C16.3433 4.0153 16.6272 3.82564 16.9396 3.69624C17.252 3.56684 17.5868 3.50024 17.9249 3.50024C18.2631 3.50024 18.5979 3.56684 18.9103 3.69624C19.2227 3.82564 19.5065 4.0153 19.7456 4.2544C19.9847 4.49349 20.1744 4.77734 20.3038 5.08974C20.4332 5.40213 20.4998 5.73695 20.4998 6.07508C20.4998 6.41322 20.4332 6.74804 20.3038 7.06043C20.1744 7.37283 19.9847 7.65668 19.7456 7.89577L7.15309 20.5002H3.5V16.8471L16.1042 4.2544Z" stroke="${_color}" stroke-width="1.41665" stroke-linejoin="round"/>
<path d="M17.6665 14.8334L17.7988 15.1909C18.2005 16.2766 19.0565 17.1327 20.1423 17.5344L20.4998 17.6667L20.1423 17.799C19.0565 18.2008 18.2005 19.0568 17.7988 20.1425L17.6665 20.5L17.5342 20.1425C17.1324 19.0568 16.2764 18.2008 15.1907 17.799L14.8332 17.6667L15.1907 17.5344C16.2764 17.1327 17.1324 16.2766 17.5342 15.1909L17.6665 14.8334Z" stroke="${_color}" stroke-width="1.41665" stroke-linejoin="round"/>
</svg>`;
  if (type === 'box-moon')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="52" height="52" viewBox="0 0 52 52" fill="none">
<foreignObject x="-2.08" y="-2.08" width="56.16" height="56.16"><div xmlns="http://www.w3.org/1999/xhtml" style="backdrop-filter:blur(1.04px);clip-path:url(#bgblur_0_461_8518_clip_path);height:100%;width:100%"></div></foreignObject><g data-figma-bg-blur-radius="2.08">
<rect x="0.371429" y="0.371429" width="51.2571" height="51.2571" rx="10.0286" fill="#E0E0E0" fill-opacity="0.3"/>
<rect x="0.371429" y="0.371429" width="51.2571" height="51.2571" rx="10.0286" stroke="white" stroke-width="0.742857"/>
<circle cx="26" cy="26" r="15" fill="#181818"/>
<g filter="url(#filter1_i_461_8518)">
<circle cx="26" cy="26" r="10" fill="white"/>
</g>
<path d="M26 33C27.8565 33 29.637 32.2625 30.9497 30.9497C32.2625 29.637 33 27.8565 33 26C33 24.1435 32.2625 22.363 30.9497 21.0503C29.637 19.7375 27.8565 19 26 19L26 26V33Z" fill="#181818"/>
</g>
<defs>
<clipPath id="bgblur_0_461_8518_clip_path" transform="translate(2.08 2.08)"><rect x="0.371429" y="0.371429" width="51.2571" height="51.2571" rx="10.0286"/>
</clipPath><filter id="filter1_i_461_8518" x="16" y="16" width="21" height="21" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feMorphology radius="4" operator="erode" in="SourceAlpha" result="effect1_innerShadow_461_8518"/>
<feOffset dx="1" dy="1"/>
<feGaussianBlur stdDeviation="1.5"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.06 0"/>
<feBlend mode="normal" in2="shape" result="effect1_innerShadow_461_8518"/>
</filter>
</defs>
</svg>`;
  if (type === "check-double")
    return `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
<path d="M2.5 9.9L5.83333 13.75L12.3167 6.25" stroke="${_color}" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M11.0166 13.75L17.4999 6.25" stroke="${_color}" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;
  if (type === "key-filled")
    return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
<path d="M17 1.25C20.1756 1.25 22.75 3.82436 22.75 7V17C22.75 20.1756 20.1756 22.75 17 22.75H7C3.82436 22.75 1.25 20.1756 1.25 17V7C1.25 3.82436 3.82436 1.25 7 1.25H17ZM17.5 9.75C17.0858 9.75 16.75 10.0858 16.75 10.5V11.75H15.75V10.5C15.75 10.0858 15.4142 9.75 15 9.75C14.5858 9.75 14.25 10.0858 14.25 10.5V11.75H11.1436C10.8168 10.5961 9.7585 9.75 8.5 9.75C6.98122 9.75 5.75 10.9812 5.75 12.5C5.75 14.0188 6.98122 15.25 8.5 15.25C9.7585 15.25 10.8168 14.4039 11.1436 13.25H17.5C17.5618 13.25 17.6212 13.2397 17.6787 13.2256C17.7045 13.2193 17.7292 13.2111 17.7539 13.2021C17.7748 13.1946 17.7954 13.1871 17.8154 13.1777C17.8395 13.1665 17.8621 13.1533 17.8848 13.1396C17.9013 13.1297 17.918 13.1205 17.9336 13.1094C17.9569 13.0928 17.9778 13.0738 17.999 13.0547C18.0128 13.0423 18.0272 13.0309 18.04 13.0176C18.06 12.9968 18.0773 12.9741 18.0947 12.9512C18.1059 12.9365 18.1179 12.9227 18.1279 12.9072C18.1433 12.8836 18.1553 12.8583 18.168 12.833C18.1763 12.8163 18.1863 12.8005 18.1934 12.7832C18.2056 12.7534 18.2134 12.7221 18.2217 12.6904C18.2378 12.6293 18.25 12.5661 18.25 12.5V10.5C18.25 10.0858 17.9142 9.75 17.5 9.75ZM8.5 11.25C9.19036 11.25 9.75 11.8096 9.75 12.5C9.75 13.1904 9.19036 13.75 8.5 13.75C7.80964 13.75 7.25 13.1904 7.25 12.5C7.25 11.8096 7.80964 11.25 8.5 11.25Z" fill="${_color}"/>
</svg>`;
  if (type === "shield")
    return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
<path d="M4 7.03285C4 6.66968 4.19689 6.33506 4.51436 6.15869L11.5144 2.2698C11.8164 2.10201 12.1836 2.10201 12.4856 2.2698L19.4856 6.15869C19.8031 6.33506 20 6.66968 20 7.03285V11.6715C20 15.3032 18.0311 18.6494 14.8564 20.4131L12.4856 21.7302C12.1836 21.898 11.8164 21.898 11.5144 21.7302L9.14357 20.4131C5.96892 18.6494 4 15.3032 4 11.6715V7.03285Z" fill="${_color}"/>
</svg>`;
  if (type === 'check-boxed')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
<rect x="2" y="2" width="20" height="20" rx="5" stroke="${_color}" stroke-width="1.5"/>
<path d="M9.5 11.5L11.5 13.5L15.5 9.5" stroke="${_color}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;
  if (type === "rocket")
    return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
<path d="M18.3033 12.8089L17.7534 12.2989L18.3033 12.8089ZM11.2322 5.73783L11.7422 6.28773L11.2322 5.73783ZM21.6606 4.27232L22.4043 4.36958L21.6606 4.27232ZM19.7688 2.38046L19.866 3.12413L19.7688 2.38046ZM6.4941 12.6506L7.16753 12.9808L6.4941 12.6506ZM11.3905 17.547L11.0603 16.8736L11.3905 17.547ZM8.22703 10.1572C7.93414 9.86432 7.45927 9.86432 7.16637 10.1572C6.87348 10.4501 6.87348 10.925 7.16637 11.2179L8.22703 10.1572ZM12.8232 16.8747C13.1161 17.1676 13.591 17.1676 13.8839 16.8747C14.1768 16.5818 14.1768 16.107 13.8839 15.8141L12.8232 16.8747ZM6.45927 18.6425C6.75216 18.3496 6.75216 17.8747 6.45927 17.5818C6.16637 17.2889 5.6915 17.2889 5.39861 17.5818L6.45927 18.6425ZM2.57018 20.4103C2.27729 20.7032 2.27729 21.178 2.57018 21.4709C2.86307 21.7638 3.33795 21.7638 3.63084 21.4709L2.57018 20.4103ZM4.33795 16.5212C4.63084 16.2283 4.63084 15.7534 4.33795 15.4605C4.04505 15.1676 3.57018 15.1676 3.27729 15.4605L4.33795 16.5212ZM1.86307 16.8747C1.57018 17.1676 1.57018 17.6425 1.86307 17.9354C2.15597 18.2283 2.63084 18.2283 2.92373 17.9354L1.86307 16.8747ZM8.58059 20.7638C8.87348 20.4709 8.87348 19.996 8.58059 19.7032C8.28769 19.4103 7.81282 19.4103 7.51992 19.7032L8.58059 20.7638ZM6.10571 21.1174C5.81282 21.4103 5.81282 21.8851 6.10571 22.178C6.39861 22.4709 6.87348 22.4709 7.16637 22.178L6.10571 21.1174ZM10.5958 21.082L11.3383 20.9759L10.5958 21.082ZM15.7577 17.6172L16.5002 17.5111L15.7577 17.6172ZM2.95907 13.4453L3.06513 12.7028L3.06513 12.7028L2.95907 13.4453ZM6.42389 8.2834L6.31782 9.02586L6.31782 9.02586L6.42389 8.2834ZM9.21965 17.1603L9.74998 16.63L7.41112 14.2911L6.88079 14.8215L6.35046 15.3518L8.68932 17.6906L9.21965 17.1603ZM18.3033 12.8089L17.7534 12.2989C15.8597 14.3406 12.7851 16.028 11.0603 16.8736L11.3905 17.547L11.7206 18.2204C13.4609 17.3673 16.7565 15.5795 18.8532 13.3189L18.3033 12.8089ZM6.4941 12.6506L7.16753 12.9808C8.01306 11.256 9.70048 8.18137 11.7422 6.28773L11.2322 5.73783L10.7222 5.18793C8.46157 7.28458 6.67381 10.5802 5.82067 12.3205L6.4941 12.6506ZM21.6606 4.27232L20.917 4.17506C20.6131 6.49841 19.8058 10.086 17.7534 12.2989L18.3033 12.8089L18.8532 13.3189C21.2487 10.7361 22.0958 6.72859 22.4043 4.36958L21.6606 4.27232ZM11.2322 5.73783L11.7422 6.28773C13.9551 4.23532 17.5427 3.42799 19.866 3.12413L19.7688 2.38046L19.6715 1.6368C17.3125 1.94532 13.305 2.79243 10.7222 5.18793L11.2322 5.73783ZM21.6606 4.27232L22.4043 4.36958C22.6154 2.75571 21.2854 1.42572 19.6715 1.6368L19.7688 2.38046L19.866 3.12413C20.503 3.04082 21.0003 3.5381 20.917 4.17506L21.6606 4.27232ZM6.88079 14.8215L7.41112 14.2911C7.04794 13.9279 6.95921 13.4057 7.16753 12.9808L6.4941 12.6506L5.82067 12.3205C5.31248 13.3571 5.56267 14.564 6.35046 15.3518L6.88079 14.8215ZM9.21965 17.1603L8.68932 17.6906C9.47711 18.4784 10.684 18.7286 11.7206 18.2204L11.3905 17.547L11.0603 16.8736C10.6354 17.0819 10.1132 16.9932 9.74998 16.63L9.21965 17.1603ZM7.6967 10.6875L7.16637 11.2179L12.8232 16.8747L13.3536 16.3444L13.8839 15.8141L8.22703 10.1572L7.6967 10.6875ZM5.92894 18.1122L5.39861 17.5818L2.57018 20.4103L3.10051 20.9406L3.63084 21.4709L6.45927 18.6425L5.92894 18.1122ZM3.80762 15.9908L3.27729 15.4605L1.86307 16.8747L2.3934 17.4051L2.92373 17.9354L4.33795 16.5212L3.80762 15.9908ZM8.05026 20.2335L7.51992 19.7032L6.10571 21.1174L6.63604 21.6477L7.16637 22.178L8.58059 20.7638L8.05026 20.2335ZM13.7071 7.50556L13.1768 6.97523C12.1028 8.04917 12.1028 9.79037 13.1768 10.8643L13.7071 10.334L14.2374 9.80366C13.7493 9.3155 13.7493 8.52404 14.2374 8.03589L13.7071 7.50556ZM13.7071 10.334L13.1768 10.8643C14.2507 11.9383 15.9919 11.9383 17.0659 10.8643L16.5355 10.334L16.0052 9.80366C15.5171 10.2918 14.7256 10.2918 14.2374 9.80366L13.7071 10.334ZM16.5355 10.334L17.0659 10.8643C18.1398 9.79038 18.1398 8.04917 17.0659 6.97523L16.5355 7.50556L16.0052 8.03589C16.4934 8.52404 16.4934 9.3155 16.0052 9.80366L16.5355 10.334ZM16.5355 7.50556L17.0659 6.97523C15.9919 5.90129 14.2507 5.90129 13.1768 6.97523L13.7071 7.50556L14.2374 8.03589C14.7256 7.54773 15.5171 7.54773 16.0052 8.03589L16.5355 7.50556ZM15.4749 18.4657L14.9445 17.9354L11.7626 21.1174L12.2929 21.6477L12.8232 22.178L16.0052 18.996L15.4749 18.4657ZM10.5958 21.082L11.3383 20.9759L10.914 18.0061L10.1716 18.1122L9.42911 18.2182L9.85338 21.1881L10.5958 21.082ZM15.4749 15.6373L14.7324 15.7434L15.0153 17.7233L15.7577 17.6172L16.5002 17.5111L16.2173 15.5312L15.4749 15.6373ZM12.2929 21.6477L11.7626 21.1174C11.6169 21.263 11.3674 21.1799 11.3383 20.9759L10.5958 21.082L9.85338 21.1881C10.0573 22.6157 11.8035 23.1977 12.8232 22.178L12.2929 21.6477ZM15.4749 18.4657L16.0052 18.996C16.3947 18.6066 16.5781 18.0564 16.5002 17.5111L15.7577 17.6172L15.0153 17.7233C15.0264 17.8011 15.0002 17.8797 14.9445 17.9354L15.4749 18.4657ZM5.57536 8.56624L5.04503 8.03591L1.86305 11.2179L2.39338 11.7482L2.92371 12.2786L6.10569 9.09657L5.57536 8.56624ZM2.95907 13.4453L2.853 14.1877L5.82285 14.612L5.92891 13.8695L6.03498 13.1271L3.06513 12.7028L2.95907 13.4453ZM8.40379 8.56624L8.50985 7.82378L6.52996 7.54094L6.42389 8.2834L6.31782 9.02586L8.29772 9.3087L8.40379 8.56624ZM2.39338 11.7482L1.86305 11.2179C0.843346 12.2376 1.42542 13.9838 2.853 14.1877L2.95907 13.4453L3.06513 12.7028C2.86119 12.6737 2.77804 12.4242 2.92371 12.2786L2.39338 11.7482ZM5.57536 8.56624L6.10569 9.09657C6.16133 9.04093 6.23992 9.01473 6.31782 9.02586L6.42389 8.2834L6.52996 7.54094C5.98467 7.46304 5.43452 7.64642 5.04503 8.03591L5.57536 8.56624Z" fill="${_color}"/>
</svg>`;
  if (type === "alert-circle")
    return `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
<g clip-path="url(#clip0_1551_11133)">
<path d="M9.99984 6.66675V10.0001M9.99984 13.3334H10.0082M18.3332 10.0001C18.3332 14.6025 14.6022 18.3334 9.99984 18.3334C5.39746 18.3334 1.6665 14.6025 1.6665 10.0001C1.6665 5.39771 5.39746 1.66675 9.99984 1.66675C14.6022 1.66675 18.3332 5.39771 18.3332 10.0001Z" stroke="${_color}" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
</g>
<defs>
</defs>
</svg>`;
  return '';
}