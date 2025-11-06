declare module "auth/App" {
  export interface AppProps {
    standalone?: boolean;
  }
  export default function App(props: AppProps): JSX.Element;
}

declare module "dashboard/App" {
  export interface AppProps {
    standalone?: boolean;
  }
  export default function App(props: AppProps): JSX.Element;
}
