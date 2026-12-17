import styles from "./Details.module.css";

export default function Receipt() {
  return (
    <div aria-hidden="true" className={styles.receipt}>
      <svg viewBox="0 0 420 320" fill="none">
        <defs>
          <linearGradient id="scanLight" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#38ce86" stopOpacity="0" />
            <stop offset="1" stopColor="#38ce86" stopOpacity=".38" />
          </linearGradient>
        </defs>
        <g stroke="#00aa63" strokeWidth="3" strokeLinecap="round">
          <path d="M89 78V56Q89 38 107 38H129 M291 38H313Q331 38 331 56V78 M89 242V264Q89 282 107 282H129 M291 282H313Q331 282 331 264V242" />
        </g>
        <g className={styles.paper}>
          <path
            fill="white"
            stroke="#c7e8d8"
            d="M120 52Q120 42 130 42H290Q300 42 300 52V278l-15-9-15 9-15-9-15 9-15-9-15 9-15-9-15 9-15-9-15 9-15-9-15 9Z"
          />
          <text
            x="210"
            y="85"
            textAnchor="middle"
            fill="#102f26"
            fontSize="15"
            fontWeight="700"
            letterSpacing="2"
          >
            KVITTUN
          </text>
          <path
            d="M141 104H279M141 194H279"
            stroke="#a9cbbd"
            strokeDasharray="4 4"
          />
          <path
            d="M145 124h56m-56 22h73m-73 22h45m60-44h25m-25 22h25m-25 22h25"
            stroke="#d6e9e0"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d="M145 217h43m46 0h41"
            stroke="#679883"
            strokeWidth="8"
            strokeLinecap="round"
          />
        </g>
        <g className={styles.beam}>
          <path d="M100 22H320V59H100Z" fill="url(#scanLight)" />
          <path d="M100 59H320" stroke="#00aa63" strokeWidth="2" />
        </g>
        <g className={styles.paper}>
          <circle
            cx="301"
            cy="251"
            r="36"
            fill="#00804a"
            stroke="white"
            strokeWidth="6"
          />
          <path
            d="m288 251 9 9 18-19"
            stroke="white"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </div>
  );
}
