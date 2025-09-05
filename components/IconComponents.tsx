
import React from 'react';

type IconProps = React.SVGProps<SVGSVGElement>;

export const UploadIcon: React.FC<IconProps> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
  </svg>
);

export const DownloadIcon: React.FC<IconProps> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
    </svg>
);

export const RefreshIcon: React.FC<IconProps> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0011.664 0l3.18-3.185m-3.181-4.992a8.25 8.25 0 00-11.664 0l-3.18 3.185" />
    </svg>
);

export const MagicIcon: React.FC<IconProps> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.037-.502.068-.75.097h-1.5c-.331 0-.648-.046-.956-.134a5.25 5.25 0 00-4.04-4.041C1.044 2.135 1 2.331 1 2.604v5.714c0 .273.044.54.134.795.09.248.203.483.344.703l1.186 1.186c.26.26.607.39.956.39h1.5c.331 0 .648.046.956.134a5.25 5.25 0 004.04 4.041c.251.09.447.134.703.134h5.714c.273 0 .54-.044.795-.134.248-.09.483-.203.703-.344l1.186-1.186c.26-.26.39-.607.39-.956v-1.5c0-.331-.046-.648-.134-.956a5.25 5.25 0 00-4.04-4.041c-.09-.251-.134-.447-.134-.703V3.104c0-.273-.044-.54-.134-.795a5.25 5.25 0 00-4.04-4.041C12.865 1.044 12.669 1 12.396 1h-1.5c-.273 0-.54.044-.795.134a5.25 5.25 0 00-4.04 4.041z" />
    </svg>
);
