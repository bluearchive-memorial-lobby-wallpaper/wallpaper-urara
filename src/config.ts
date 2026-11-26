import {
  assertWallpaperDefinition,
  createDialogueLineResolver,
  defineWallpaper,
} from "ba-memorial-lobby-wallpaper-runtime";

export type VoiceLocale = "ja" | "zh-cn" | "ko";
export type SubtitleLocale = "zh-cn" | "ja" | "ko" | "en";

// ---------------------------------------------------------------------------
// Project identity.
//
// This file is the single source of truth for character-specific content.
// Replace every placeholder value with the actual character data before
// building a wallpaper from this template. See docs/CREATING-A-PROJECT.md.
// ---------------------------------------------------------------------------
export const PROJECT = {
  id: "blue-archive-urara",
  slug: "urara",
  title: "Urara",
  editionLabel: `PUBLIC EDITION · ${__WALLPAPER_VERSION__}`,
} as const;

export const VOICE_LOCALES: readonly VoiceLocale[] = ["ja"];
export const SUBTITLE_LOCALES: readonly SubtitleLocale[] = ["ja","ko"];

export const BGM = {
  title: "Daily Routine 247",
  path: `./assets/${PROJECT.slug}/bgm/my-character-bgm.flac`,
} as const;

export interface DialogueLine {
  id: string;
  text: Record<SubtitleLocale, string>;
}

export interface DialogueDefinition {
  index: number;
  motionAnimation: string;
  attachmentAnimation: string;
  duration: number;
  lines: readonly DialogueLine[];
}

// Replace the placeholder model/animation/bone values below with values
// obtained from `npm run inspect:spine` after placing the real model in
// local-assets/original/model/.
export const MODEL = {
  binary: `./assets/${PROJECT.slug}/model/my-character.skel`,
  atlases: {
    "2k": `./assets/${PROJECT.slug}/model/my-character.atlas`,
    "4k": `./assets/${PROJECT.slug}/model-4k/my-character.atlas`,
    "8k": `./assets/${PROJECT.slug}/model-8k/my-character.atlas`,
  },
  spineVersion: "4.2.33",
  introAnimation: "Start_Idle_01",
  idleAnimation: "Idle_01",
  designViewport: {
    width: 2560,
    height: 1600,
    centerX: 0,
    centerY: 900,
  },
  tracks: {
    base: 0,
    motion: 1,
    attachment: 2,
  },
  interaction: {
    eyeBone: "Touch_Eye",
    headControlBone: "Touch_Point",
    headAnchorBone: "Touch_Point_Key",
    lookAnimation: "Look_01_M",
    lookEndMotionAnimation: "LookEnd_01_M",
    lookEndAttachmentAnimation: "LookEnd_01_A",
    patMotionAnimation: "Pat_01_M",
    patAttachmentAnimation: "Pat_01_A",
    patEndMotionAnimation: "PatEnd_01_M",
    patEndAttachmentAnimation: "PatEnd_01_A",
    headRadius: { x: 270, y: 230 },
    bodyFromHead: { x: -70, y: -610, radiusX: 620, radiusY: 900 },
    eyeClamp: { x: 112.5, y: 200 },
    patClamp: 34,
    dragThresholdPixels: 9,
    cooldownSeconds: 0.55,
    dialogueGraceSeconds: 0.75,
  },
} as const;

// Example dialogue placeholders. Replace the ids with the real event ids used
// by the voice files and fill in the localized subtitle text.
export const DIALOGUES: readonly DialogueDefinition[] = [
  {
    "index": 1,
    "motionAnimation": "Talk_01_M",
    "attachmentAnimation": "Talk_01_A",
    "duration": 21.000001907348633,
    "lines": [
      {
        "id": "ch0340_memoriallobby_1_1",
        "text": {
          "zh-cn": "",
          "ja": "不思議なものですね。\n外部の立ち入りを\n禁じている花園で――",
          "ko": "신기하네요. 외부인의 출입을\n금지하고 있던 화원에서……",
          "en": ""
        }
      },
      {
        "id": "ch0340_memoriallobby_1_2",
        "text": {
          "zh-cn": "",
          "ja": "つい先日まで禁じられていた、\n演劇の台本を\nこうして眺めているだなんて。",
          "ko": "얼마 전까지 금지돼 있던 연극의\n대본을 이렇게 바라보고 있다니.",
          "en": ""
        }
      }
    ]
  },
  {
    "index": 2,
    "motionAnimation": "Talk_02_M",
    "attachmentAnimation": "Talk_02_A",
    "duration": 26.166667938232422,
    "lines": [
      {
        "id": "ch0340_memoriallobby_2_1",
        "text": {
          "zh-cn": "",
          "ja": "校則に違反している\nわけではありません。",
          "ko": "교칙을 위반하는 건 아니랍니다.",
          "en": ""
        }
      },
      {
        "id": "ch0340_memoriallobby_2_2",
        "text": {
          "zh-cn": "",
          "ja": "ですが、なんだか……\n悪いことをしているような\n気持ちになります。",
          "ko": "하지만 뭔가…… 나쁜 짓을\n하는 듯한 기분이 들어요.",
          "en": ""
        }
      }
    ]
  },
  {
    "index": 3,
    "motionAnimation": "Talk_03_M",
    "attachmentAnimation": "Talk_03_A",
    "duration": 11.333333969116211,
    "lines": [
      {
        "id": "ch0340_memoriallobby_3",
        "text": {
          "zh-cn": "",
          "ja": "ふふ……わたくし――悪い子に\nなってしまったのかも\nしれません。",
          "ko": "후후……\n저, 나쁜 아이가\n되어 버린 걸지도 모르겠네요.",
          "en": ""
        }
      }
    ]
  },
  {
    "index": 4,
    "motionAnimation": "Talk_04_M",
    "attachmentAnimation": "Talk_04_A",
    "duration": 21.666667938232422,
    "lines": [
      {
        "id": "ch0340_memoriallobby_4_1",
        "text": {
          "zh-cn": "",
          "ja": "……ええ。元より、\nわたくしは\n良い子ではありません。",
          "ko": "…… 네. 애초에,\n저는 착한 아이가 아니에요.",
          "en": ""
        }
      },
      {
        "id": "ch0340_memoriallobby_4_2",
        "text": {
          "zh-cn": "",
          "ja": "美しいバラには\n棘があるように……。",
          "ko": "아름다운 장미에는\n가시가 있듯이…….",
          "en": ""
        }
      },
      {
        "id": "ch0340_memoriallobby_4_3",
        "text": {
          "zh-cn": "",
          "ja": "わたくしだって、\n棘を持っているのです。",
          "ko": "저 역시, 가시를 품고 있답니다.",
          "en": ""
        }
      }
    ]
  },
  {
    "index": 5,
    "motionAnimation": "Talk_05_M",
    "attachmentAnimation": "Talk_05_A",
    "duration": 15.666667938232422,
    "lines": [
      {
        "id": "ch0340_memoriallobby_5_1",
        "text": {
          "zh-cn": "",
          "ja": "ええと……今聞いたことは――",
          "ko": "아 그게……\n지금 들으신 건…….",
          "en": ""
        }
      },
      {
        "id": "ch0340_memoriallobby_5_2",
        "text": {
          "zh-cn": "",
          "ja": "わたくしと先生だけの秘密……\nですよ？",
          "ko": "저와 선생님만의\n비밀…… 이에요?",
          "en": ""
        }
      }
    ]
  },
  {
    "index": 6,
    "motionAnimation": "Talk_06_M",
    "attachmentAnimation": "Talk_06_A",
    "duration": 11.333333969116211,
    "lines": [
      {
        "id": "ch0340_memoriallobby_6",
        "text": {
          "zh-cn": "",
          "ja": "秘密の花園で交わした言葉、\nですからね？",
          "ko": "비밀의 화원에서 나눈\n이야기, 이니까요?",
          "en": ""
        }
      }
    ]
  }
] as const;

export function voicePath(eventId: string, locale: VoiceLocale): string {
  return `./assets/${PROJECT.slug}/audio/${locale}/${eventId.toLowerCase()}.ogg`;
}

export const WALLPAPER_DEFINITION = defineWallpaper({
  schemaVersion: 1,
  id: PROJECT.id,
  model: {
    binary: MODEL.binary,
    atlases: MODEL.atlases,
    spineVersion: MODEL.spineVersion,
    designViewport: MODEL.designViewport,
  },
  animations: {
    intro: MODEL.introAnimation,
    idle: MODEL.idleAnimation,
    tracks: MODEL.tracks,
  },
  interactions: {
    eyeBone: MODEL.interaction.eyeBone,
    headControlBone: MODEL.interaction.headControlBone,
    headAnchorBone: MODEL.interaction.headAnchorBone,
    look: {
      animation: MODEL.interaction.lookAnimation,
      endMotionAnimation: MODEL.interaction.lookEndMotionAnimation,
      endAttachmentAnimation: MODEL.interaction.lookEndAttachmentAnimation,
    },
    pat: {
      motionAnimation: MODEL.interaction.patMotionAnimation,
      attachmentAnimation: MODEL.interaction.patAttachmentAnimation,
      endMotionAnimation: MODEL.interaction.patEndMotionAnimation,
      endAttachmentAnimation: MODEL.interaction.patEndAttachmentAnimation,
    },
    headRadius: MODEL.interaction.headRadius,
    bodyFromHead: MODEL.interaction.bodyFromHead,
    eyeClamp: MODEL.interaction.eyeClamp,
    patClamp: MODEL.interaction.patClamp,
    dragThresholdPixels: MODEL.interaction.dragThresholdPixels,
    cooldownSeconds: MODEL.interaction.cooldownSeconds,
    dialogueGraceSeconds: MODEL.interaction.dialogueGraceSeconds,
  },
  dialogues: DIALOGUES.map((dialogue) => ({
    index: dialogue.index,
    motionAnimation: dialogue.motionAnimation,
    attachmentAnimation: dialogue.attachmentAnimation,
    durationSeconds: dialogue.duration,
    lines: dialogue.lines,
  })),
  audio: {
    bgm: BGM,
    voicePath,
    voiceLocales: VOICE_LOCALES,
    subtitleLocales: SUBTITLE_LOCALES,
  },
});

assertWallpaperDefinition(WALLPAPER_DEFINITION);

export const findDialogueLine = createDialogueLineResolver(
  WALLPAPER_DEFINITION.dialogues,
);
