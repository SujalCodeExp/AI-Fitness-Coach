// Access globals from script tags in index.html
const { tf, poseDetection } = window;

let detector = null;

export const initDetector = async () => {
  if (detector) return detector;
  
  await tf.ready();
  console.log("TFJS WebGL backend ready");
  
  const model = poseDetection.SupportedModels.MoveNet;
  const detectorConfig = {
    modelType: poseDetection.movenet.modelType.SINGLEPOSE_LIGHTNING,
    enableSmoothing: true
  };
  
  detector = await poseDetection.createDetector(model, detectorConfig);
  return detector;
};

export const estimatePose = async (videoElement) => {
  if (!detector) throw new Error("Detector not initialized yet!");
  const poses = await detector.estimatePoses(videoElement, {
    flipHorizontal: false, // Don't flip by default unless user is facing a mirror
    maxPoses: 1
  });
  return poses[0] || null;
};
