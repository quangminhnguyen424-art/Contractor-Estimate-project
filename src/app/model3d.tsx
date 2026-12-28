import { Redirect } from 'expo-router';

/** 3D from drawings is on the web app only (model3d.web.tsx). The phone apps have no link to this page; an address typed by hand goes home. */
export default function Model3dPhone() {
  return <Redirect href="/" />;
}
