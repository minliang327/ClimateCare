
import { RiskCategory, DressingInfo } from './types';

export const WIND_SPEED_MAP: Record<number, number> = {
  0: 0.1, 1: 1.0, 2: 2.5, 3: 4.5, 4: 6.5, 5: 9.0, 6: 12.0, 7: 15.0, 8: 19.0, 9: 21.0, 10: 21.0, 11: 21.0, 12: 21.0
};

export const RISK_MAPPING: Record<RiskCategory, DressingInfo> = {
  [RiskCategory.COLD_LOW]: {
    indoor: ['长袖衬衫', '薄针织衫', '长裤'],
    outdoor: ['轻薄夹克', '羊绒围巾'],
    diet: ['红枣生姜茶', '温热粥品'],
    recipe: { name: '红枣生姜茶', description: '红枣5枚、生姜3片，水煎服。驱风散寒。' }
  },
  [RiskCategory.COLD_MOD]: {
    indoor: ['厚针织衫', '保暖长裤', '抓绒背心'],
    outdoor: ['厚羽绒服', '保暖帽', '羊毛袜'],
    diet: ['羊肉汤', '红糖老姜汤'],
    recipe: { name: '清炖羊肉汤', description: '白萝卜配羊肉，小火慢炖。温中补虚，御寒。' }
  },
  [RiskCategory.COLD_EXTREME]: {
    indoor: ['保暖内衣', '厚抓绒衣', '厚棉袜'],
    outdoor: ['长款羽绒服', '护脸面罩', '暖宝宝'],
    diet: ['当归生姜羊肉汤', '高热量食物'],
    recipe: { name: '当归生姜羊肉汤', description: '经典汉方，极强驱寒，适合三九严冬。' }
  },
  [RiskCategory.HEAT_LOW]: {
    indoor: ['全棉短袖', '阔腿裤'],
    outdoor: ['遮阳伞', '防晒衣'],
    diet: ['菊花茶', '绿豆汤'],
    recipe: { name: '蜂蜜菊花茶', description: '杭白菊泡开，微凉加蜂蜜。清热明目。' }
  },
  [RiskCategory.HEAT_MOD]: {
    indoor: ['莫代尔背心', '冰丝短裤'],
    outdoor: ['大檐遮阳帽', '墨镜'],
    diet: ['酸梅汤', '西瓜', '凉面'],
    recipe: { name: '古法酸梅汤', description: '乌梅、山楂、甘草。生津止渴，消暑解腻。' }
  },
  [RiskCategory.HEAT_HIGH]: {
    indoor: ['透气单衣', '开空调(26度)'],
    outdoor: ['防晒霜', '清凉油'],
    diet: ['冬瓜汤', '苦瓜片'],
    recipe: { name: '荷叶冬瓜汤', description: '新鲜荷叶、冬瓜块。利尿消肿，解暑。' },
    warning: '建议减少户外活动'
  },
  [RiskCategory.HEAT_EXTREME]: {
    indoor: ['极轻薄衣物', '及时补液'],
    outdoor: ['必须外出请带遮阳伞', '防暑药物'],
    diet: ['电解质水', '温凉汤品'],
    recipe: { name: '绿豆百合粥', description: '绿豆煮烂后加百合。清热降火之良方。' },
    warning: '极端高温，不建议出门'
  }
};
