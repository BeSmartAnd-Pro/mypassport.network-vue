import {defineComponent, h, type PropType} from 'vue';
import {signInClass, signInLabelFor, type SignInVariant} from '@besmartandpro/mypassport.network-ui';
export const SignInButton = defineComponent({
  name: 'MyPassportSignInButton', inheritAttrs: false,
  props: {href: {type:String, required:true}, logoSrc: {type:String, required:true}, variant: {type:String as PropType<SignInVariant>, default:'full'}, dark:Boolean, fullWidth:Boolean, locale:{type:String,default:'pl'}, label:String},
  setup(props, {attrs}) {
    return () => h('a', {...attrs, href:props.href, class:[signInClass(props), attrs.class], 'aria-label':props.variant === 'icon' ? (props.label ?? signInLabelFor(props.locale)) : undefined, title:props.variant === 'icon' ? (props.label ?? signInLabelFor(props.locale)) : undefined}, [
      h('img', {class:'mypassport-signin__logo', src:props.logoSrc, width:26, height:26, alt:''}),
      props.variant === 'icon' ? null : h('span', props.label ?? signInLabelFor(props.locale))
    ]);
  }
});
