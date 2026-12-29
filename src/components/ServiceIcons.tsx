import type { ReactNode } from 'react';

const yellow = 'var(--color-primary)';

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-auto" fill="none" stroke="white"
      strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

export function ServiceArt01() {
  return (
    <Icon>
      <path d="M31 104C31 13 209 13 209 104" />
      <path strokeWidth="0.8" d="M44 36H196M31 116V134M209 116V134" />
      <g stroke={yellow}>
        {[31, 120, 209].map(x => <rect key={x} x={x-6} y={x===120?30:98} width="12" height="12" />)}
        <circle cx="39" cy="36" r="5" /><circle cx="201" cy="36" r="5" />
        <path strokeWidth="1.8" d="M120 61L174 145Q156 157 151 179H89Q84 157 66 145Z" />
        <path d="M120 62V116" />
      </g>
      <circle cx="120" cy="127" r="11" />
      <rect x="81" y="179" width="78" height="18" rx="5" />
      <path d="M90 197V212M150 197V212M99 188H111" />
    </Icon>
  );
}

export function ServiceArt02() {
  return (
    <Icon>
      <path d="M46 89H196V194Q196 202 188 202H54Q46 202 46 194Z" />
      <path d="M46 114H196M62 183H88M62 174H76M153 183H180" />
      <g stroke={yellow}>
        <g transform="rotate(-17 46 89)">
          <rect x="46" y="64" width="150" height="25" rx="3" />
          {[53,83,113,143,173].map(x=><path key={x} d={`M${x} 89l15-25`}/>)}
        </g>
        {[53,83,113,143,173].map(x=><path key={x} d={`M${x} 89l15 25`}/>)}
        <path strokeWidth="1.8" d="M120 127L129 146L150 149L135 164L139 185L120 175L101 185L105 164L90 149L111 146Z" />
      </g>
      <path d="M198 49V68M189 59H207M34 42V54M28 48H40" />
    </Icon>
  );
}

export function ServiceArt03() {
  return (
    <Icon>
      <rect x="29" y="41" width="182" height="132" rx="10" />
      <path d="M29 142H211M47 157H193M67 67H90M51 87H81M61 107H84" />
      <g stroke={yellow}>
        <path strokeWidth="1.8" d="M106 64Q100 61 100 68V117Q100 123 106 120L151 96Q157 92 151 89Z" />
        <path d="M162 65Q192 92 162 119M173 56Q212 92 173 128" />
        <path d="M123 149V165M47 201H193" />
      </g>
      {[47,120,193].map(x=><path key={x} stroke={x===120?yellow:'white'} d={`M${x} 190l11 11-11 11-11-11Z`} />)}
    </Icon>
  );
}

export function ServiceArt04() {
  return (
    <Icon>
      <path d="M149 41C91 16 24 59 24 123C24 182 80 219 131 206C158 199 157 181 138 168C120 155 130 136 150 139C192 146 211 122 197 87" />
      <ellipse cx="98" cy="164" rx="13" ry="17" transform="rotate(-36 98 164)" />
      <g stroke={yellow}>
        {[[55,131],[61,94],[86,67],[121,61]].map(([cx,cy])=><circle key={cx} cx={cx} cy={cy} r="10" />)}
        <path d="M134 104C156 69 199 22 211 28C225 35 179 90 150 117Z" />
        <path strokeWidth="1.8" d="M133 104C103 94 112 126 91 131C115 140 141 139 150 117Z" />
      </g>
      <path d="M147 86L166 102M157 76L176 92" />
    </Icon>
  );
}

export function ServiceArt05() {
  return (
    <Icon>
      <path d="M24 133V67L74 45V114M74 57L120 30L166 57V114M166 45L216 67V133M24 133L74 114L120 129L166 114L216 133" />
      <g stroke={yellow}>
        <path d="M24 67L74 114M74 45L24 133M166 45L216 133M216 67L166 114" />
        <path d="M74 57L120 78L166 57L120 129L74 57M120 30V129" />
        <path strokeWidth="1" d="M104 173L24 133M136 173L216 133M111 166L74 114M129 166L166 114" />
      </g>
      <rect x="59" y="175" width="122" height="36" rx="8" />
      <path d="M72 187H87M72 195H87M153 187H168M75 211V216M165 211V216" />
      <circle cx="120" cy="187" r="21" stroke={yellow} />
      <circle cx="120" cy="187" r="12" />
    </Icon>
  );
}

export function ServiceArt06() {
  return (
    <Icon>
      <circle cx="120" cy="120" r="10" stroke={yellow} />
      <circle cx="120" cy="120" r="19" />
      {Array.from({length: 12}, (_, i) => (
        <g key={i} transform={`rotate(${i*30} 120 120)`}>
          <path stroke={yellow} d="M120 101Q96 82 120 53Q144 82 120 101Z" />
          <path d="M120 89V76M107 70Q98 52 120 29Q142 52 133 70" />
          <path stroke={yellow} d="M120 18V22" />
          <circle cx="120" cy="46" r="3" transform="rotate(15 120 120)" />
        </g>
      ))}
    </Icon>
  );
}

export function ServiceArt07() {
  return (
    <Icon>
      {/* Classical bust on a stepped plinth */}
      <path d="M95 104L93 124Q91 132 70 139Q54 144 51 158L47 176H193L189 158Q186 144 170 139Q149 132 147 124L145 104" />
      <path d="M86 65L88 90Q89 103 109 116Q120 123 131 116Q151 103 152 90L154 65" />
      <path d="M86 69Q74 61 78 78Q80 91 88 91M154 69Q166 61 162 78Q160 91 152 91" />
      <path stroke={yellow} strokeWidth="1.8" d="M80 65Q69 55 77 44Q74 29 90 28Q95 14 111 19Q123 8 136 19Q153 15 156 30Q171 34 164 49Q170 60 157 67L148 51Q130 53 117 39Q108 51 91 51Z" />
      <path stroke={yellow} d="M90 28Q85 42 101 38M111 19Q101 26 108 31M136 19Q126 26 134 34Q140 40 147 34" />
      <path d="M96 66L110 68M130 68L144 66M99 74L107 75M133 75L141 74M120 71L116 89L123 90M113 101H127" />
      <path d="M94 122L109 142M146 122L131 142" />
      <g stroke={yellow}>
        <path d="M74 138Q88 158 138 176M89 131Q107 150 158 164M166 138L143 160M179 145L151 176" />
        <path strokeWidth="1.8" d="M83 177V196H157V177M68 196H172V214H68Z" />
      </g>
    </Icon>
  );
}
