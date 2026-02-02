import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Sequence,
  Img,
  staticFile,
  Easing,
} from "remotion";

/**
 * v8 - prompt1に基づく修正
 *
 * 修正点:
 * 1. objectFit: 'cover' で画像を確実に全体カバー
 * 2. scale(1.1) で余裕を持たせて端が見えないように
 * 3. パンニング範囲を正確に計算（透明領域を絶対に露出させない）
 */

// 宇宙背景（安全なパンアニメーション）
const CosmicBackground: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames, width, height } = useVideoConfig();

  // スケール係数（1.1で10%の余裕を持たせる）
  const SCALE_FACTOR = 1.1;

  // スケール後のサイズ
  const scaledWidth = width * SCALE_FACTOR;
  const scaledHeight = height * SCALE_FACTOR;

  // パン可能な範囲（スケールで生まれた余裕分の半分を使用）
  // 左右均等に余裕があるので、片方向への移動は (scaledWidth - width) / 2
  const panRange = (scaledWidth - width) / 2;

  // 滑らかなパン（右→左方向）
  const panProgress = interpolate(
    frame,
    [0, durationInFrames],
    [0, 1],
    {
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.quad),
    }
  );

  // 開始位置: 画像を右にオフセット（右端が見える）
  // 終了位置: 画像を左にオフセット（左端が見える）
  // ※ objectFit: cover なので、translateXは画像の移動方向
  const translateX = interpolate(panProgress, [0, 1], [panRange, -panRange]);

  // 垂直方向は中央に固定
  const translateY = -(scaledHeight - height) / 2;

  return (
    <AbsoluteFill className="overflow-hidden">
      <Img
        src={staticFile("cosmic-background.png")}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: scaledWidth,
          height: scaledHeight,
          objectFit: "cover",
          transform: `translate(${translateX}px, ${translateY}px)`,
        }}
      />
      {/* 軽いビネット効果 */}
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse at center, transparent 30%, rgba(0, 0, 0, 0.4) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

// シーン1: 問いかけ（0-1.5秒）
const QuestionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fadeIn = spring({
    frame,
    fps,
    config: { damping: 200 },
  });

  const fadeOut = interpolate(
    frame,
    [1.2 * fps, 1.5 * fps],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const y = interpolate(fadeIn, [0, 1], [20, 0]);

  return (
    <AbsoluteFill className="flex items-center justify-center">
      <div
        style={{
          opacity: fadeIn * fadeOut,
          transform: `translateY(${y}px)`,
        }}
        className="text-center"
      >
        <p
          className="text-5xl font-light text-white leading-relaxed"
          style={{
            textShadow: "0 2px 20px rgba(0, 0, 0, 0.8), 0 4px 40px rgba(0, 0, 0, 0.5)",
          }}
        >
          今日の自分、
        </p>
        <p
          className="text-5xl font-light text-white mt-2"
          style={{
            textShadow: "0 2px 20px rgba(0, 0, 0, 0.8), 0 4px 40px rgba(0, 0, 0, 0.5)",
          }}
        >
          振り返れていますか？
        </p>
      </div>
    </AbsoluteFill>
  );
};

// シーン2: 解決策（1.5-3.5秒）
const SolutionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 80 },
  });

  const fadeOut = interpolate(
    frame,
    [1.7 * fps, 2 * fps],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const y = interpolate(progress, [0, 1], [25, 0]);

  return (
    <AbsoluteFill className="flex items-center justify-center">
      <div
        style={{
          opacity: progress * fadeOut,
          transform: `translateY(${y}px)`,
        }}
        className="text-center"
      >
        <p
          className="text-4xl text-white font-light"
          style={{
            textShadow: "0 2px 20px rgba(0, 0, 0, 0.8), 0 4px 40px rgba(0, 0, 0, 0.5)",
          }}
        >
          話すだけで、
        </p>
        <p
          className="text-5xl text-white font-normal mt-4"
          style={{
            textShadow: "0 2px 20px rgba(0, 0, 0, 0.8), 0 4px 40px rgba(0, 0, 0, 0.5)",
          }}
        >
          自分が見えてくる
        </p>
      </div>
    </AbsoluteFill>
  );
};

// シーン3: タイトル（3.5-5秒）- 視認性を大幅に改善
const TitleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 背景カードのアニメーション（先に表示）
  const cardProgress = spring({
    frame,
    fps,
    config: { damping: 25, stiffness: 100 },
  });

  const cardOpacity = interpolate(cardProgress, [0, 1], [0, 1]);
  const cardScale = interpolate(cardProgress, [0, 1], [0.95, 1]);

  // タイトルアニメーション（少し遅れて）
  const titleProgress = spring({
    frame: frame - 5,
    fps,
    config: { damping: 15, stiffness: 80 },
  });

  const titleOpacity = interpolate(titleProgress, [0, 1], [0, 1]);
  const titleScale = interpolate(titleProgress, [0, 1], [0.95, 1]);

  // タグラインアニメーション（さらに遅れて、でも早めに表示）
  const taglineProgress = spring({
    frame: frame - 8,
    fps,
    config: { damping: 20, stiffness: 80 },
  });

  const taglineOpacity = interpolate(taglineProgress, [0, 1], [0, 1]);
  const taglineY = interpolate(taglineProgress, [0, 1], [10, 0]);

  return (
    <AbsoluteFill className="flex items-center justify-center">
      {/* 背景カード（視認性確保のため） */}
      <div
        className="absolute rounded-3xl"
        style={{
          opacity: cardOpacity,
          transform: `scale(${cardScale})`,
          width: "85%",
          maxWidth: "1200px",
          height: "320px",
          background: "linear-gradient(135deg, rgba(20, 10, 40, 0.85) 0%, rgba(10, 20, 50, 0.85) 100%)",
          backdropFilter: "blur(20px)",
          boxShadow: "0 20px 60px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.1)",
          border: "1px solid rgba(255, 255, 255, 0.1)",
        }}
      />

      <div className="text-center relative z-10">
        {/* メインタイトル */}
        <div
          style={{
            opacity: titleOpacity,
            transform: `scale(${titleScale})`,
          }}
        >
          <h1
            className="text-8xl font-semibold text-white tracking-wide"
            style={{
              textShadow: "0 4px 30px rgba(100, 200, 255, 0.5), 0 2px 10px rgba(0, 0, 0, 0.8)",
            }}
          >
            Daily Sharings
          </h1>
        </div>

        {/* タグライン - より目立つように */}
        <div
          style={{
            opacity: taglineOpacity,
            transform: `translateY(${taglineY}px)`,
          }}
          className="mt-8"
        >
          <p
            className="text-3xl text-white font-light tracking-wider"
            style={{
              textShadow: "0 2px 15px rgba(0, 0, 0, 0.8), 0 0 30px rgba(100, 200, 255, 0.3)",
            }}
          >
            声で綴る、あなたの物語
          </p>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// メインコンポジション
export const DailySharingsIntro: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill>
      {/* 宇宙背景（控えめなパンアニメーション） */}
      <CosmicBackground />

      {/* シーン1: 問いかけ (0-1.5秒) */}
      <Sequence durationInFrames={1.5 * fps} premountFor={0.5 * fps}>
        <QuestionScene />
      </Sequence>

      {/* シーン2: 解決策 (1.5-3.5秒) */}
      <Sequence from={1.5 * fps} durationInFrames={2 * fps} premountFor={0.5 * fps}>
        <SolutionScene />
      </Sequence>

      {/* シーン3: タイトル (3.5-5秒) */}
      <Sequence from={3.5 * fps} durationInFrames={1.5 * fps} premountFor={0.5 * fps}>
        <TitleScene />
      </Sequence>
    </AbsoluteFill>
  );
};
